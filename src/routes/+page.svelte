<script lang="ts">
  import { format } from "$lib";

  let pages = $state("");

  let [front, back, samePages] = $derived.by(() => {
    try {
      return format(pages);
    } catch (err) {
      return ["", "", true];
    }
  });
  let same = $derived(samePages ? "Same" : "Different");

  let copied = $state([false, false]);

  async function copy(text: "front" | "back") {
    try {
      await navigator.clipboard.writeText(text === "front" ? front : back);
      const idx = text === "front" ? 0 : 1;
      copied[idx] = true;
      setTimeout(() => (copied[idx] = false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  }
</script>

<main>
  <h1>Separate page numbers for double-sided printing</h1>
  <h2>Pages</h2>
  <textarea bind:value={pages}></textarea>
  <button onclick={() => (pages = "")}>Clear 🗑️</button>
</main>
<hr />
<section>
  <h2>Formatted page strings</h2>
  <div class="results">
    <div>
      <button disabled={copied[0]} onclick={() => copy("front")}>
        {copied[0] ? "✅ Copied!" : "📋 Copy"}
      </button>
    </div>
    <div>
      {front}
    </div>
    <div>
      <button disabled={copied[1]} onclick={() => copy("back")}>
        {copied[1] ? "✅ Copied!" : "📋 Copy"}
      </button>
    </div>
    <div>
      {back}
    </div>
    <div class="span-all">
      <span class:red={!samePages}>{same}</span> number of pages.
    </div>
  </div>
</section>
<hr />
<section>
  <h2>About</h2>
  <div>
    <p>
      I'm too cheapskate to buy a printer with duplex printing features, so I
      have to print the odd and even pages manually. For example, for pages 1-8,
      I will have to print pages 1,3,5,7 on a first run and then 8,6,4,2 on a
      second run. This little tool helps me get the page number strings to pass
      into the printer.
    </p>
  </div>
</section>

<style>
  main,
  section {
    max-width: 80ch;
    margin-inline: auto;
  }
  textarea {
    width: 100%;
  }
  .results {
    display: grid;
    grid-template-columns: 5.5rem 1fr;
    gap: 1rem;
  }
  .results > div {
    align-content: center;
  }
  .results > div:has(button) {
    text-align: center;
  }
  .span-all {
    grid-column: 1/-1;
  }
  .red {
    color: red;
    font-weight: bold;
  }
  button {
    padding: 0.5rem;
  }
</style>
