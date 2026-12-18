/**
 * @param {import('node-pg-migrate').MigrationBuilder} pgm
 */
export const up = (pgm) => {
    pgm.createTable('users', {
        id: { type: 'bigserial', primaryKey: true, },
        wogc_id: { type: 'text', notNull: true, unique: true },
        username: { type: 'text', notNull: true, unique: true },
        password_hash: { type: 'text', notNull: true },
        is_admin: { type: 'boolean', notNull: true, default: false },
        creation_date: { type: 'bigint', notNull: true },
    });

    pgm.createTable('sessions', {
        id: { type: 'text', primaryKey: true },
        user_id: {
            type: 'bigint',
            notNull: true,
            references: '"users"(id)',
            onDelete: 'CASCADE',
        },
        expires_at: { type: 'bigint', notNull: true },
    });

    pgm.createIndex('sessions', 'user_id');
};

/**
 * @param {import('node-pg-migrate').MigrationBuilder} pgm
 */
export const down = (pgm) => {
    pgm.dropTable('sessions');
    pgm.dropTable('users');
};