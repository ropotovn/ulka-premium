import type { Metadata } from "next";
import { CabinetClient } from "./CabinetClient";

export const metadata: Metadata = {
  title: "Личный кабинет",
  description: "Карта сил, история миссий и семейные практики. Демо-кабинет ULKA хранит данные только в вашем браузере.",
};

export default function CabinetPage() {
  return <CabinetClient />;
}
