import { describe, expect, it } from "vitest"

import { DEFAULT_SCOPES, parseScopes } from "./scopes"

describe("scopes", () => {
  it("requests analyses:read by default", () => {
    expect(DEFAULT_SCOPES).toContain("analyses:read")
  })

  it("accepts analyses:read in --scopes", () => {
    expect(parseScopes("analyses:read")).toEqual({ ok: true, scopes: ["analyses:read"] })
  })
})
