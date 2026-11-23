"""Add common query indexes and database-level property cleanup cascades."""

from alembic import op

revision = '20261114_0003'
down_revision = '20261113_0002'
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_index('ix_properties_status_created_at', 'properties', ['status', 'created_at'])
    op.create_index('ix_users_role', 'users', ['role'])
    op.create_index('ix_property_reviews_reviewer_id', 'property_reviews', ['reviewer_id'])
    op.execute('ALTER TABLE property_reviews DROP CONSTRAINT IF EXISTS property_reviews_property_id_fkey')
    op.execute(
        'ALTER TABLE property_reviews ADD CONSTRAINT property_reviews_property_id_fkey '
        'FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE'
    )
    op.execute('ALTER TABLE wishlist_items DROP CONSTRAINT IF EXISTS wishlist_items_property_id_fkey')
    op.execute(
        'ALTER TABLE wishlist_items ADD CONSTRAINT wishlist_items_property_id_fkey '
        'FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE'
    )


def downgrade() -> None:
    op.execute('ALTER TABLE wishlist_items DROP CONSTRAINT IF EXISTS wishlist_items_property_id_fkey')
    op.execute(
        'ALTER TABLE wishlist_items ADD CONSTRAINT wishlist_items_property_id_fkey '
        'FOREIGN KEY (property_id) REFERENCES properties(id)'
    )
    op.execute('ALTER TABLE property_reviews DROP CONSTRAINT IF EXISTS property_reviews_property_id_fkey')
    op.execute(
        'ALTER TABLE property_reviews ADD CONSTRAINT property_reviews_property_id_fkey '
        'FOREIGN KEY (property_id) REFERENCES properties(id)'
    )
    op.drop_index('ix_property_reviews_reviewer_id', table_name='property_reviews')
    op.drop_index('ix_users_role', table_name='users')
    op.drop_index('ix_properties_status_created_at', table_name='properties')
