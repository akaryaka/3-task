- клиентские (RCC)

```tsx
"use client";

import { useState } from "react";

export default function Test() {
  let [name, setName] = useState("user");

  return (
    <div>
      <p>hello, {name}!</p>
    </div>
  );
}
```

- серверные (RSC)

```tsx
"use server";

export default function Test() {
  let name = "user";

  return (
    <div>
      <p>hello, {name}!</p>
    </div>
  );
}
```
