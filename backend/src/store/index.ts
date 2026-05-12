import { UserRecord, LicenseRecord, InviteRecord, LicenseType } from '../types';
import { v4 as uuid } from 'uuid';

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function inviteCode(): string {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

function yearFromNow(): string {
  const d = new Date(); d.setFullYear(d.getFullYear() + 1);
  return d.toISOString();
}

function daysFromNow(n: number): string {
  const d = new Date(); d.setDate(d.getDate() + n);
  return d.toISOString();
}

const LICENSE_DEFAULTS: Record<LicenseType, { amount: number; expireDays: number }> = {
  lite: { amount: 30, expireDays: 365 },
  pro: { amount: 100, expireDays: 730 },
  year: { amount: -1, expireDays: 365 },   // -1 means unlimited daily
  topup: { amount: 10, expireDays: 365 },
};

class MemoryStore {
  private users = new Map<string, UserRecord>();
  private codes = new Map<string, LicenseRecord>();
  private invitations: InviteRecord[] = [];

  constructor() { this.seed(); }

  private seed(): void {
    const types: LicenseType[] = ['lite','pro','year','topup'];
    for (const t of types) {
      for (let i = 1; i <= 5; i++) {
        const code = `HB-${t.toUpperCase()}-${String(i).padStart(4,'0')}`;
        this.codes.set(code, {
          code, type: t,
          extraData: { ...LICENSE_DEFAULTS[t] },
          used: false, createdAt: new Date().toISOString(),
        });
      }
    }
  }

  /* ── Users ── */
  findByPhone(phone: string): UserRecord | undefined { return this.users.get(phone); }
  findById(id: string): UserRecord | undefined { for (const u of this.users.values()) if (u.id === id) return u; }
  findByInviteCode(code: string): UserRecord | undefined { for (const u of this.users.values()) if (u.inviteCode === code) return u; }

  createUser(phone: string): UserRecord {
    const u: UserRecord = {
      id: uuid(), phone,
      totalQuota: 1, membership: 'free', dailyUsed: 0,
      lastResetDate: today(), inviteCode: inviteCode(),
      createdAt: new Date().toISOString(),
    };
    this.users.set(phone, u);
    return u;
  }

  findOrCreate(phone: string): UserRecord {
    return this.findByPhone(phone) || this.createUser(phone);
  }

  updateUser(u: UserRecord): void { this.users.set(u.phone, u); }

  /* ── Quota ── */
  resetDailyIfNeeded(u: UserRecord): void {
    const t = today();
    if (u.lastResetDate !== t) {
      u.dailyUsed = 0;
      if (u.membership !== 'yearly' && u.totalQuota === 0) u.totalQuota = 1;
      u.lastResetDate = t;
      this.updateUser(u);
    }
    if (u.membership === 'yearly' && u.membershipExpireAt && new Date(u.membershipExpireAt) < new Date()) {
      u.membership = 'free'; u.membershipExpireAt = undefined;
      this.updateUser(u);
    }
  }

  getRemaining(u: UserRecord): { remaining: number; maxDaily: number } {
    this.resetDailyIfNeeded(u);
    if (u.membership === 'yearly') return { remaining: Math.max(0, 15 - u.dailyUsed), maxDaily: 15 };
    return { remaining: u.totalQuota, maxDaily: 1 };
  }

  consumeQuota(u: UserRecord): boolean {
    this.resetDailyIfNeeded(u);
    if (u.membership === 'yearly') {
      const rem = 15 - u.dailyUsed;
      if (rem > 0) { u.dailyUsed++; this.updateUser(u); return true; }
      return false;
    }
    if (u.totalQuota > 0) { u.totalQuota--; this.updateUser(u); return true; }
    return false;
  }

  /* ── Licenses ── */
  getLicense(code: string): LicenseRecord | undefined { return this.codes.get(code); }

  useLicense(code: string, userId: string): { success: boolean; message: string; type?: LicenseType } {
    const l = this.codes.get(code);
    if (!l) return { success: false, message: '激活码无效' };
    if (l.used) return { success: false, message: '激活码已使用' };
    l.used = true; l.usedBy = userId; l.usedAt = new Date().toISOString();

    const u = this.findById(userId);
    if (!u) return { success: false, message: '用户不存在' };

    if (l.type === 'year') {
      u.membership = 'yearly';
      u.membershipExpireAt = yearFromNow();
      u.dailyUsed = 0;
    } else {
      const amt = l.extraData.amount || 10;
      u.totalQuota += amt;
    }
    this.updateUser(u);
    const labels: Record<LicenseType, string> = { lite: '轻量点卡 30次', pro: '畅享点卡 100次', year: '深度年卡', topup: '补充包 10次' };
    return { success: true, message: `激活成功：${labels[l.type]}`, type: l.type };
  }

  addLicenses(type: LicenseType, count: number): string[] {
    const codes: string[] = [];
    for (let i = 1; i <= count; i++) {
      const seq = String(this.codes.size + i).padStart(4, '0');
      const code = `HB-${type.toUpperCase()}-${seq}`;
      this.codes.set(code, { code, type, extraData: { ...LICENSE_DEFAULTS[type] }, used: false, createdAt: new Date().toISOString() });
      codes.push(code);
    }
    return codes;
  }

  /* ── Invites ── */
  addInvite(inviterId: string, inviteeId: string): void {
    this.invitations.push({ inviterId, inviteeId, createdAt: new Date().toISOString() });
    const inviter = this.findById(inviterId);
    if (inviter) { inviter.totalQuota += 1; this.updateUser(inviter); }
    const invitee = this.findById(inviteeId);
    if (invitee) { invitee.totalQuota += 1; this.updateUser(invitee); }
  }

  isDuplicateInvite(inviteeId: string): boolean {
    return this.invitations.some(i => i.inviteeId === inviteeId);
  }

  getInviteStats(userId: string): { count: number; totalReward: number } {
    const count = this.invitations.filter(i => i.inviterId === userId).length;
    return { count, totalReward: count };
  }

  getDateString = today;
}

export const store = new MemoryStore();
