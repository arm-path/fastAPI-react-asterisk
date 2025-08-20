from typing import TYPE_CHECKING, List

from sqlalchemy import String, Integer, ForeignKey, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


if TYPE_CHECKING:
    from app.users.models import User, UserGroupAssociation
    from app.devices.models import Device


class Group(Base):
    __tablename__ = 'group'

    __table_args__ = (
        UniqueConstraint('logical_address', 'group_id'),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    logical_address: Mapped[int] = mapped_column(Integer, nullable=False)
    group_id: Mapped[int | None] = mapped_column(ForeignKey('group.id', ondelete='CASCADE'), nullable=True)

    group = relationship('Group', remote_side=[id], backref='groups')
    devices: Mapped[List['Device']] = relationship(back_populates='group')
    users: Mapped[List['User']] = relationship(secondary='association_table', back_populates='groups')

    def __str__(self):
        return self.title
