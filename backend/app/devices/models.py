from typing import Optional, TYPE_CHECKING, List

from sqlalchemy import String, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base

if TYPE_CHECKING:
    from app.groups.models import Group


class Model(Base):
    __tablename__ = 'model'
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(255), unique=True)
    door_opening_code: Mapped[Optional[str]] = mapped_column(String(255))  # TODO: Accept python code and execute it.
    identifier_entry_code: Mapped[Optional[str]] = mapped_column(String(255)) # TODO: Accept python code and execute it.
    devices: Mapped[List['Device']] = relationship(back_populates='model')

    def __str__(self):
        return self.title


class Device(Base):
    __tablename__ = 'device'
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    group_id: Mapped[int] = mapped_column(ForeignKey('group.id', ondelete='CASCADE'), nullable=False)
    model_id: Mapped[int] = mapped_column(ForeignKey('model.id', ondelete='CASCADE'), nullable=False)
    sip: Mapped[Optional[str]] = mapped_column(ForeignKey('ps_endpoints.id'), nullable=True)
    ip_address: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    ip_port: Mapped[Optional[str]] = mapped_column(String(5), nullable=True)
    sn: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    user: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    password: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)

    group: Mapped['Group'] = relationship(back_populates='devices')
    model: Mapped[Model] = relationship(back_populates='devices')

    def __str__(self):
        return self.title
