/**
 * @param {import('node-pg-migrate').MigrationBuilder} pgm
 */
export const up = (pgm) => {
    pgm.addColumns('users', {
        role: { type: 'text', notNull: true, default: '' },
        banned_until: { type: 'bigint' },
        banned_reason: { type: 'text' }
    });
    pgm.dropColumns('users', [
        'is_admin' // replaced by role
    ]);

    pgm.createTable('user_reports', {
        id: { type: 'bigserial', primaryKey: true },
        reporter_id: { type: 'bigint', notNull: true, references: 'users(id)', onDelete: 'CASCADE' },
        reported_id: { type: 'bigint', notNull: true, references: 'users(id)', onDelete: 'CASCADE' },
        reason: { type: 'text', notNull: true }
    });
    pgm.createIndex('user_reports', 'reporter_id');
    pgm.createIndex('user_reports', 'reported_id');

    pgm.createTable('inbox_messages', {
        id: { type: 'bigserial', primaryKey: true },
        user_id: { type: 'bigint', notNull: true, references: 'users(id)', onDelete: 'CASCADE' },
        kind: { type: 'text', notNull: true },
        data: { type: 'jsonb', notNull: true },
        creation_date: { type: 'bigint', notNull: true },
        has_read: { type: 'boolean', notNull: true, default: false },
    });
    pgm.createIndex('inbox_messages', ['user_id', { name: 'creation_date', sort: 'DESC' }]);
    pgm.createIndex('inbox_messages', 'user_id', { where: 'has_read = false' });

    pgm.createTable('site_settings', {
        key: { type: 'text', primaryKey: true },
        value: { type: 'jsonb', notNull: true }
    });
    pgm.sql(`
        INSERT INTO site_settings (key, value)
        VALUES ('allow_create_accounts', 'true'::jsonb)
    `);
};