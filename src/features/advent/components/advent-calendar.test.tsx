import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { AdventCalendar } from "@/features/advent/components/advent-calendar";

describe("AdventCalendar", () => {
  it(
    "canjea el día 1, gira la tarjeta y luego muestra el regalo",
    { timeout: 10_000 },
    async () => {
      const user = userEvent.setup();
      render(<AdventCalendar />);

      await user.click(screen.getByRole("button", { name: "Día 1, disponible" }));
      // El acertijo se ve desde que se abre la tarjeta.
      expect(screen.getByText(/^Tengo palabras sin tener voz/)).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Canjear cupón" }));

      // Mientras gira, el regalo todavía no se ve.
      expect(screen.getByText("Abriendo tu regalo…")).toBeInTheDocument();
      expect(screen.queryByText(/^Tengo palabras sin tener voz/)).toBeNull();
      // jsdom no ejecuta animaciones CSS: el regalo aparece por el temporizador de respaldo.
      expect(
        await screen.findByText(/^Tengo palabras sin tener voz/, {}, { timeout: 3000 }),
      ).toBeInTheDocument();
      expect(screen.getByText("Canjeado")).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Cerrar" }));

      expect(screen.getByRole("button", { name: "Día 1, canjeado" })).toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: "Día 2, en espera" }));
      expect(screen.getByRole("timer")).toHaveTextContent(/^(24:00|23:59)/);
      expect(screen.queryByRole("button", { name: "Canjear cupón" })).toBeNull();
    },
  );

  it("no deja abrir un día bloqueado", () => {
    render(<AdventCalendar />);
    expect(screen.getByRole("button", { name: "Día 5, bloqueado" })).toBeDisabled();
  });
});
