/**
 * @param {import('node-pg-migrate').MigrationBuilder} pgm
 */
export const up = (pgm) => {
    pgm.addColumns('user_reports', {
        creation_date: { type: 'bigint', notNull: true }
    });
    pgm.addConstraint('user_reports', 'constraint_user_reports_unique', {
        unique: ['reporter_id', 'reported_id']
    });
};