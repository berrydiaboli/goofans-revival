/**
 * @param {import('node-pg-migrate').MigrationBuilder} pgm
 */
export const up = (pgm) => {
    pgm.addColumns('users', {
        bio: { type: 'text', notNull: true, default: '' },
        country: { type: 'text' }
    });
};