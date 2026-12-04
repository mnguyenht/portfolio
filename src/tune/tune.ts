// Opening timings.
// Read at the moment they're used (each cut, each scramble), so a change lands on the next one.
export const tune = {
  cutMs: 850, // time on each preset; stays over 400ms so cuts never pass 3 a second (WCAG flashes)
  scrambleMs: 200, // how long the Binary name takes to decode
}
