import {describe,expect,it} from 'vitest';
import {can,canResolveException,payout,readiness,roles,seed,type PermissionAction,type Role} from './domain';
describe('critical workflow rules',()=>{
  it('caps Jordan readiness for the high severity commission conflict',()=>{const s=seed();const jordan=s.agents.find(a=>a.id==='jordan')!;const r=readiness(jordan,s.exceptions);expect(r.cap).toBe(69);expect(r.score).toBeLessThanOrEqual(69)});
  it('calculates a deterministic agent payout',()=>{const maya=seed().agents[0];const r=payout(maya,10000);expect(r.agent).toBe(8000);expect(r.net).toBe(7005)});
  it('rejects invalid payout input',()=>expect(()=>payout(seed().agents[0],-1)).toThrow());
  it('enforces the complete role/action permission matrix',()=>{
    const expected:Record<PermissionAction,Role[]>={
      start:['Recruiter','Operations','Admin'],
      editPlan:['Finance','Admin'],
      approvePlan:['Finance','Admin'],
      simulatePayout:['Finance','Admin'],
      ready:['Operations','Admin'],
      task:['Operations','Finance','Compliance','Admin'],
    };
    (Object.keys(expected) as PermissionAction[]).forEach(action=>roles.forEach(role=>expect(can(role,action),`${role} / ${action}`).toBe(expected[action].includes(role))));
  });
  it('allows only the assigned exception owner or Admin to resolve',()=>{
    const exception=seed().exceptions[0];
    expect(exception.owner).toBe('Finance');
    expect(canResolveException('Finance',exception)).toBe(true);
    expect(canResolveException('Admin',exception)).toBe(true);
    expect(canResolveException('Operations',exception)).toBe(false);
    expect(canResolveException('Compliance',exception)).toBe(false);
    expect(canResolveException('Recruiter',exception)).toBe(false);
  });
});
