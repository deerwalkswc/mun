from __future__ import annotations

import threading
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from uuid import UUID

ONLINE_TTL = timedelta(seconds=45)


@dataclass(frozen=True, slots=True)
class PresenceEntry:
    id: UUID
    email: str
    name: str | None
    last_seen: datetime


class PresenceStore:
    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._entries: dict[UUID, PresenceEntry] = {}

    def heartbeat(self, *, admin_id: UUID, email: str, name: str | None) -> list[PresenceEntry]:
        now = datetime.now(timezone.utc)
        entry = PresenceEntry(
            id=admin_id,
            email=email,
            name=name,
            last_seen=now,
        )
        with self._lock:
            self._entries[admin_id] = entry
            return self._online_locked(now)

    def leave(self, admin_id: UUID) -> None:
        with self._lock:
            _ = self._entries.pop(admin_id, None)

    def online(self) -> list[PresenceEntry]:
        now = datetime.now(timezone.utc)
        with self._lock:
            return self._online_locked(now)

    def _online_locked(self, now: datetime) -> list[PresenceEntry]:
        cutoff = now - ONLINE_TTL
        stale = [admin_id for admin_id, entry in self._entries.items() if entry.last_seen < cutoff]
        for admin_id in stale:
            del self._entries[admin_id]
        return sorted(self._entries.values(), key=lambda entry: entry.email.lower())


presence_store = PresenceStore()
