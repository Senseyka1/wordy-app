import { MutationObserver, onlineManager } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { queryClient } from "./queryClient";

describe("queryClient without a network connection", () => {
  beforeEach(() => {
    onlineManager.setOnline(false);
  });

  afterEach(() => {
    onlineManager.setOnline(true);
    queryClient.clear();
  });

  it("runs queries", async () => {
    const queryFn = () => Promise.resolve("words");

    await expect(queryClient.fetchQuery({ queryKey: ["words"], queryFn })).resolves.toBe("words");
  });

  it("runs mutations", async () => {
    const mutation = new MutationObserver(queryClient, {
      mutationFn: () => Promise.resolve("saved"),
    });

    await expect(mutation.mutate()).resolves.toBe("saved");
  });
});
