import { statusMeta, ALL_STATUSES } from './status.util';

describe('status.util', () => {
  it('returns metadata for every defined status', () => {
    ALL_STATUSES.forEach(status => {
      const meta = statusMeta(status);
      expect(meta.label).toBe(status);
      expect(meta.className).toContain('status-');
    });
  });
});
