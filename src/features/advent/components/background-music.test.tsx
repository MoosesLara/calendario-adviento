import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { BackgroundMusic } from "@/features/advent/components/background-music";

afterEach(() => vi.restoreAllMocks());

describe("BackgroundMusic", () => {
  it("intenta sonar al cargar la página", () => {
    const play = vi
      .spyOn(HTMLMediaElement.prototype, "play")
      .mockResolvedValue(undefined);
    render(<BackgroundMusic />);
    expect(play).toHaveBeenCalledOnce();
  });

  it("si el navegador lo bloquea, empieza con el primer clic", async () => {
    const play = vi
      .spyOn(HTMLMediaElement.prototype, "play")
      .mockRejectedValueOnce(new DOMException("bloqueado", "NotAllowedError"))
      .mockResolvedValue(undefined);
    const user = userEvent.setup();
    render(<BackgroundMusic />);
    await user.click(document.body);
    expect(play).toHaveBeenCalledTimes(2);

    // Una vez sonando, los siguientes clics no la reinician.
    await user.click(document.body);
    expect(play).toHaveBeenCalledTimes(2);
  });
});
