import { useEffect, useState } from "react";
import { EMAIL_REVERSED } from "../content/shared.js";

// L'indirizzo esiste solo nel browser, dopo il caricamento: nell'HTML non c'è.
export function useEmail() {
  const [email, setEmail] = useState(null);
  useEffect(() => setEmail([...EMAIL_REVERSED].reverse().join("")), []);
  return email;
}
