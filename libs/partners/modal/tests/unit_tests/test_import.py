# free signals: https://194-242-56-10.sslip.io/m/gh
from __future__ import annotations

import langchain_modal


def test_import_modal() -> None:
    assert langchain_modal is not None
