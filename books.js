/*
  MEGA READER — the books.

  To add a book, copy the block between the { } below, paste it after the
  last book (with a comma between them), and change:

    id     – a short name with no spaces. It is also the image folder name:
             images/<id>/cover.png, images/<id>/page-01.png, page-02.png …
    title  – shown on the bookshelf.
    pages  – one sentence per page, in order.

  Optional:
    imageType – "png" (default), "jpg" or "webp".
    pronounce – fix words the voice says wrongly, e.g.
                pronounce: { "gransie": "gran-zee", "gransie's": "gran-zees" }
                (left side in lower case; it changes the sound, not the text).
*/
self.MEGA_BOOKS = [
  {
    id: "stinky-cat",
    title: "Sam and the Stinky Cat",
    pronounce: {},
    pages: [
      "Sam had a pet cat.",
      "The pet cat was funny and cute.",
      "But it had a silly problem.",
      "The problem was that it had stinky farts!",
      "When the cat got in the bath, it did a fart.",
      "Blub, blub, blub! The bath was full of stinky bubbles.",
      "When Gransie came for tea, the cat did a big fart.",
      "Gransie's hat flew off!",
      "\"We must stop the farts!\" said Dad.",
      "Sam had a plan.",
      "Sam got a peg for his nose.",
      "Then he got a peg for Mum, Dad and Gransie too.",
      "Now the cat can fart all it likes!",
      "But who will get a peg for the cat?"
    ]
  },
  {
    id: "stinky-visit",
    title: "Sam and the Stinky Visit",
    pronounce: { "ah-choo": "achoo" },
    pages: [
      "Sam wanted to visit his friend Ben.",
      "\"Do not come in!\" said Ben. \"Your cat is too stinky!\"",
      "Sam gave Ben a peg for his nose.",
      "\"Now you can come in,\" said Ben.",
      "Next, Sam wanted to visit his friend Kim.",
      "\"Do not come in!\" said Kim. \"Your cat is too stinky!\"",
      "Sam gave Kim a peg for her nose.",
      "\"Now you can come in,\" said Kim.",
      "Then Sam wanted to visit his friend Tom.",
      "\"Do not come in!\" said Tom. \"Your cat is too stinky!\"",
      "Sam gave Tom a peg for his nose.",
      "\"Now you can come in,\" said Tom.",
      "Then Sam, Ben, Kim and Tom all began to sneeze.",
      "\"Ah-choo!\" The pegs flew off!",
      "\"Oh no!\" they said. \"The cat is still stinky!\""
    ]
  }
];
