from typing import Optional, TYPE_CHECKING, List

from sqlalchemy import String, ForeignKey, Boolean
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base

if TYPE_CHECKING:
    from app.groups.models import Group


class User(Base):
    __tablename__ = 'user'

    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(155), nullable=False)
    email: Mapped[Optional[str]] = mapped_column(String(155), nullable=True, unique=True)
    phone: Mapped[Optional[int]] = mapped_column(String(155), nullable=True, unique=True)
    password: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    sip: Mapped[Optional[str]] = mapped_column(ForeignKey('ps_endpoints.id'), nullable=True)
    is_installer: Mapped[bool] = mapped_column(default=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=False)

    groups: Mapped[List['Group']] = relationship(secondary='association_table', back_populates='users')

    def __str__(self):
        return self.username


class UserGroupAssociation(Base):
    __tablename__ = 'association_table'
    user_id: Mapped[int] = mapped_column(ForeignKey('user.id', ondelete='CASCADE'), primary_key=True)
    group_id: Mapped[int] = mapped_column(ForeignKey('group.id', ondelete='CASCADE'), primary_key=True)
