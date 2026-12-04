from typing import TypedDict

from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.core.database import SessionLocal
from app.modules.committees.models import Committee, Position


class CommitteeSeed(TypedDict):
    name: str
    code: str
    agenda: str | None
    positions: list[str]

SEED_DATA: list[CommitteeSeed] = [
        {
            'name' : 'United Nations Human Rights Council',
            'code' : 'UNHRC',
            'agenda': None,
            'positions' : ['Chairperson', 'Vice Chairperson']
            },

        {
            'name' : 'United Nations Children’s Fund',
            'code' : 'UNICEF',
            'agenda': None,
            'positions' : ['Chairperson', 'Vice Chairperson']
            },

        {
            'name' : 'United Nations Office for Disaster Risk Reduction',
            'code' : 'UNDRR',
            'agenda': None,
            'positions' : ['Chairperson', 'Vice Chairperson']
            },

        {
            'name' : 'United Nations Entity for Gender Equality and the Empowerment of Women',
            'code' : 'UNWOMEN',
            'agenda': None,
            'positions' : ['Chairperson', 'Vice Chairperson']
            },

        {
            'name' : 'United Nations Security Council',
            'code' : 'UNSC',
            'agenda': None,
            'positions' : ['Chairperson', 'Vice Chairperson']
            },
        {
            'name' : 'United Nations Office on Drugs and Crime',
            'code' : 'UNODC',
            'agenda': None,
            'positions' : ['Chairperson', 'Vice Chairperson']
            },
        {
            'name': 'Federal Parliament of Nepal',
            'code': 'FPN',
            'agenda': None,
            'positions': ['Speaker', 'Deputy Speaker']
            },
        {
            'name': 'International Press',
            'code': 'IP',
            'agenda': None,
            'positions': ['Head of Press']
            }
        ]


def seed_committees_and_positions() -> None:
    if not SEED_DATA:
        print("No committee seed data configured.")
        return

    with SessionLocal.begin() as session:
        _apply_seed_data(session)

    print(f"Seeded or updated {len(SEED_DATA)} committees.")


def _apply_seed_data(session: Session) -> None:
    committees = {
        committee.code: committee
        for committee in session.scalars(
            select(Committee).options(selectinload(Committee.positions))
        ).all()
    }
    positions = {
        position.name: position
        for position in session.scalars(select(Position)).all()
    }

    for item in SEED_DATA:
        committee = committees.get(item["code"])
        if committee is None:
            committee = Committee(
                name=item["name"],
                code=item["code"],
                agenda=item["agenda"],
            )
            session.add(committee)
            committees[item["code"]] = committee
        else:
            committee.name = item["name"]
            committee.code = item["code"]
            committee.agenda = item["agenda"]

        committee.positions = []
        for position_name in item["positions"]:
            position = positions.get(position_name)
            if position is None:
                position = Position(name=position_name)
                positions[position_name] = position
            committee.positions.append(position)


if __name__ == "__main__":
    seed_committees_and_positions()
