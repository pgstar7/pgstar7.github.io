// Swings a picture frame when a mouse reaches it, a finger touches it or the keyboard selects it.
// The class stays until the swing ends, so a frame never snaps back halfway.
for (const frame of document.querySelectorAll("figure")) {
  const swing = () => frame.classList.add("swing");
  frame.addEventListener("pointerenter", swing);
  frame.addEventListener("focusin", (event) => event.target.matches(":focus-visible") && swing());
  frame.addEventListener("animationend", () => frame.classList.remove("swing"));
}
