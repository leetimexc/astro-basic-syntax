// src/stores/counterStore.ts
import { atom, map } from "nanostores";
import { persistentAtom } from "@nanostores/persistent";

// 持久化计数器（自动保存到 LocalStorage）
export const count = persistentAtom<number>("count", 0, {
  encode: JSON.stringify,
  decode: JSON.parse,
});

// 对象状态（持久化）
export const userStore = persistentAtom(
  "user",
  { name: "Guest", isLoggedIn: false },
  {
    encode: JSON.stringify,
    decode: JSON.parse,
  }
);

// 带方法的 Store
export function incrementCount() {
  count.set(count.get() + 1);
}

export function setUser(name: string) {
  const currentUser = userStore.get();
  userStore.set({
    ...currentUser,
    name,
    isLoggedIn: true,
  });
}
