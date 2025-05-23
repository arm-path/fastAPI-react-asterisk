from sqlalchemy import String, Integer, ForeignKey, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


class Group(Base):
    __tablename__ = 'group'

    __table_args__ = (
        UniqueConstraint('logical_address', 'group_id'),
        UniqueConstraint('slug', 'group_id'),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    slug: Mapped[str] = mapped_column(String(255), nullable=False)
    logical_address: Mapped[int] = mapped_column(Integer, nullable=False)
    group_id: Mapped[int | None] = mapped_column(ForeignKey('group.id', ondelete='CASCADE'), nullable=True)

    group = relationship('Group', remote_side=[id], backref='sub_groups')

    def __str__(self):
        return self.title


