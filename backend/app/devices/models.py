from typing import Optional

from sqlalchemy import String, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Model(Base):
    __tablename__ = 'model'
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(255), unique=True)

    def __str__(self):
        return self.title


class Device(Base):
    __tablename__ = 'device'
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    group_id: Mapped[int] = mapped_column(ForeignKey('group.id', ondelete='CASCADE'), nullable=False)
    model_id: Mapped[int] = mapped_column(ForeignKey('model.id', ondelete='CASCADE'), nullable=False)
    sip: Mapped[Optional[str]] = mapped_column(ForeignKey('ps_endpoints.id'), nullable=True)
    ip_address: Mapped[str] = mapped_column(String(255))
    user: Mapped[str] = mapped_column(String(255))
    password: Mapped[str] = mapped_column(String(255))

    def __str__(self):
        return self.title
