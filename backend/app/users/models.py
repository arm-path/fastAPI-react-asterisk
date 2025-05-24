from typing import Optional

from sqlalchemy import String, ForeignKey, Boolean
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class User(Base):
    __tablename__ = 'user'

    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(155), nullable=False)
    email: Mapped[Optional[str]] = mapped_column(String(155), nullable=True, unique=True)
    phone: Mapped[Optional[int]] = mapped_column(String(155), nullable=True, unique=True)
    password: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    description: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    group_id: Mapped[int] = mapped_column(ForeignKey('group.id', ondelete='CASCADE'))
    sip: Mapped[Optional[str]] = mapped_column(ForeignKey('ps_endpoints.id'), nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=False)

    def __str__(self):
        return self.username
