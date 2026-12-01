import { useState } from "react";
import { Tag } from "../Tag.js";

export default function Removable() {
  const [shown, setShown] = useState(true);
  return shown ? <Tag onRemove={() => setShown(false)}>Draft</Tag> : null;
}
