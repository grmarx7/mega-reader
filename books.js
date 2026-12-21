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
    warmup    – a word-finding game shown before page 1, e.g.
                warmup: { find: "one", show: "1", count: 7,
                          others: ["two", "three", "four"] }
                find = the word to tap, show = what goes in the box at the
                bottom, count = how many copies, others = the other words.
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
  },
  {
    id: "stinky-rocket",
    title: "Sam and the Stinky Rocket",
    pronounce: {},
    pages: [
      "Sam had a big box.",
      "Sam said, \"I want to make the box into a rocket.\"",
      "\"I will put paint on the box,\" said Sam.",
      "Sam put paint on the box to look like a rocket.",
      "\"I will put rocket parts on the box,\" said Sam.",
      "Sam put rocket parts and a big engine on the box.",
      "\"The rocket is done!\" said Sam.",
      "\"I am so sad that the rocket will not blast off,\" said Sam.",
      "Sam sat in the box and cried.",
      "Sam's cat came into the box and sat next to Sam.",
      "Sam put a peg on his nose.",
      "Sam said, \"I am sorry, stinky cat. The rocket will not go.\"",
      "The cat looked at Sam. The cat smiled at Sam. The cat farted.",
      "The fart was so BIG and so powerful that it made the rocket blast off the ground!",
      "\"That was the biggest fart I have ever seen!\" said Sam. The box flew into outer space.",
      "Sam and the cat had so much fun."
    ]
  },
  {
    id: "dad-magic",
    title: "Dad Needed Magic",
    pronounce: {},
    pages: [
      "Sam lived with his dad and a fat ginger cat called Pickle.",
      "Pickle slept all day on the sofa. Sometimes he did a little fart.",
      "\"Pickle!\" said Sam, holding his nose. \"That is so stinky!\"",
      "One sunny morning, Dad went out into the garden.",
      "\"Look at these lovely roses,\" he said. He bent down and gave them a big sniff.",
      "CRACK!",
      "\"Ow! My nose!\" cried Dad. His nose had gone all wonky, like a bent banana.",
      "Sam ran to help. Just then, Pickle strolled out of the house.",
      "He sat down next to Dad, lifted his tail and farted.",
      "A green cloud floated up into the air. Dad sniffed it.",
      "\"Yuck!\" he said.",
      "Then his nose went POP! It was perfectly straight again.",
      "Sam's mouth fell open. \"Dad,\" he whispered. \"I think Pickle is magic.\"",
      "Dad laughed. \"Don't be silly, Sam. Magic cats aren't real.\"",
      "But the next day, Gransie baked chocolate chip cookies. The whole kitchen smelled warm and sweet.",
      "Dad took a big, happy sniff.",
      "Drip… drip… drip.",
      "His eye went red and began to bleed.",
      "\"Oh no!\" cried Gransie. \"Somebody get a plaster!\"",
      "\"We don't need a plaster,\" said Sam. \"We need Pickle!\"",
      "Sam found Pickle asleep in the washing basket.",
      "He carried him into the kitchen and held him up next to Dad.",
      "Pickle yawned. Then he farted.",
      "Dad's eye stopped dripping straight away. It was as good as new.",
      "\"Well, I never,\" said Gransie.",
      "After that, Dad had to be very careful.",
      "He walked past the flower shop with his nose pinched shut.",
      "He ate his toast without smelling it.",
      "When Sam's birthday cake came out, Dad wore a clothes peg on his nose.",
      "\"Happy birthday, Sam!\" he said, in a funny, squashed-up voice.",
      "But wherever Dad went, Pickle went too, just in case.",
      "And every time something nice made Dad's nose go CRACK or his eye go drip, Pickle was ready to fart."
    ]
  },
  {
    id: "pickle-kite",
    title: "Pickle and the Kite",
    pronounce: {},
    pages: [
      "Sam had a new kite. It was red and blue with a long tail.",
      "Sam wanted to fly it high in the sky. \"Come on, kite! Let's fly!\" said Sam.",
      "But there was no wind.",
      "Sam ran up and down the garden. He ran as fast as he could.",
      "But the kite would not fly. \"I am sad because my kite will not fly,\" said Sam.",
      "Just then, Pickle came out of the house. He sat down next to Sam.",
      "Pickle looked at the kite. Then Pickle lifted his tail. He did a HUGE fart!",
      "WHOOSH! The kite shot up into the sky.",
      "But the kite string was wrapped around Pickle's tummy!",
      "Up went Pickle, flying into the sky. Sam looked up. \"My cat is flying!\"",
      "Pickle did another huge fart. The kite flew even higher!",
      "Pickle did another fart, and then another. Every fart made the kite fly faster and higher.",
      "Pickle was having the ride of his life!",
      "But then something went wrong.",
      "Pickle lifted his tail, but nothing came out. He tried again, but he had no more farts!",
      "The kite stopped flying. Down came Pickle, faster and faster!",
      "SPLAT! Pickle landed in the big muddy puddle.",
      "Sam ran over to give him a hug. \"You were the best kite ever!\" said Sam.",
      "Pickle smiled. Then his tummy made a funny noise.",
      "\"OH NO!\" shouted Sam. \"NOT AGAIN!\""
    ]
  },
  {
    id: "pirates",
    title: "Sam and the Pirates",
    pronounce: {},
    // "\n" inside a page starts a new line on screen.
    pages: [
      "Sam and Pickle went out on a big boat. The sun was hot and the sea was blue. Sam stood at the front of the boat.\n\"I am the captain!\" shouted Sam.",
      "Then Sam saw a big black ship. It had a red flag with a skull on it. \"Oh no! It is a pirate ship!\" shouted Sam.",
      "The pirate ship came closer and closer. A big hook hit the side of the boat. The pirates climbed on board with big swords and black hats. One pirate had a black eye patch.",
      "\"Give us your boat!\" shouted the pirates.\n\"NO!\" shouted Sam. \"This is MY boat!\"\nSam picked up a big stick and ran at the pirates.",
      "WHACK! Sam hit one pirate on the bum. BONK! He hit another pirate on the head. Sam was so strong and so brave. The pirates could not stop him!",
      "Sam fought and fought. One by one, the pirates fell to the deck. Soon, Sam had almost won the fight.\n\"You will never beat me!\" shouted Sam.",
      "But then Sam looked at the pirate ship. He could not believe his eyes! There were FIFTY more pirates coming. They all had swords and big black hats.\n\"Oh no!\" said Sam. \"There are too many!\"",
      "Pickle had been sitting very still. But now he stood up. He lifted his tail and did the BIGGEST fart ever!\nA huge green cloud filled the boat.",
      "The pirates held their noses. \"YUCK! WHAT IS THAT SMELL?\" they shouted. They ran back to their ship as fast as they could. One pirate even jumped into the sea!",
      "Sam looked at Pickle. \"You saved us, Pickle!\" he said. \"I was strong, but you were STINKY!\"\nPickle looked very proud. Sam was the bravest boy on the sea. And Pickle was the stinkiest cat in the world."
    ]
  },
  {
    id: "brave-one",
    title: "The Brave One",
    warmup: {
      find: "one",
      show: "1",
      count: 7,
      others: ["two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"]
    },
    pronounce: { "eeeek": "eek" },
    pages: [
      "One sunny day, Sam and Dad went to the zoo.\n\"I am the brave one in this family,\" said Dad, puffing out his chest.\n\"Not one thing scares me!\" Dad said.\n\"There is only one lion here, and I want to see it first!\" said Sam.\n\"I want one ice cream first,\" said Dad. \"One big one!\"",
      "Then they came to the lion. It was the biggest one Sam had ever seen.\nThe lion opened its mouth and did one huge \"ROAR!\"\nDad jumped so high that one of his shoes flew off!",
      "Then one of the zookeepers came running.\n\"Help, everyone!\" she shouted. \"The one and only lion has got out!\"",
      "Dad let out one tiny squeak: \"EEEEK!\"\nHe ran so fast that his shorts fell down, and everyone could see his underpants with yellow ducks on!\nThen Dad dived head first into one of the bins.",
      "But there was one boy who did not run away.\nThat one boy was Sam!\nSam was not scared. Not one bit!",
      "Dad's one bare foot was sticking out of the bin.\nThe lion crept up to it and took one big sniff.\nThat one foot was SO stinky that the lion's eyes began to water!",
      "Next, the lion licked Dad's foot: one lick, two licks, three licks!\n\"Someone help!\" giggled Dad. \"That one tickles!\"",
      "Sam took one big, deep breath.\n\"STOP!\" he shouted, so loud that every one of the birds flew up into the sky.\n\"That one is MY dad!\"",
      "Then Sam did one amazing thing.\nHe picked up the lion with one hand and held it high above his head!\nEveryone gasped.\nSam carried the lion back to its cage and popped it in, one paw at a time.\nWith one loud CLANG, the gate was shut.",
      "\"Hooray for Sam!\" everyone cheered. \"He is the strongest one at the zoo!\"\nThen Dad crawled out of the bin with one fish on his head and his duck pants still showing.\n\"See?\" said Dad. \"I told you I was the brave one!\"\nSam laughed and gave Dad one big hug.\n\"No, Dad,\" said Sam. \"You are the funny one!\""
    ]
  },
  {
    id: "pickle-christmas",
    title: "Pickle Saves Christmas",
    warmup: {
      find: "two",
      show: "2",
      count: 7,
      others: ["one", "three", "four", "five", "six", "seven", "eight", "nine", "ten"]
    },
    pronounce: {},
    pages: [
      "It was the night before Christmas.\nSam had two socks on his bed. One sock was for Sam and one was for Pickle.\n\"Only two more hours,\" said Dad. \"Then he will come!\"\nDad ate two mince pies. Then he ate two more.",
      "In the night, Sam woke up.\nBUMP! BUMP! There were two big bumps in the garden.\n\"Dad! Wake up!\" said Sam.\nBut Dad just did two loud snores.",
      "Sam put on his two boots and ran out into the snow with Pickle.\nIn the garden was a big red sleigh with two reindeer.\nA man with a long white beard sat in the sleigh. He looked very sad.",
      "\"Help!\" said Father Christmas. \"My sleigh is stuck in the snow. My two reindeer are too tired to pull it out!\"\n\"I still have two hundred houses to visit,\" he said. \"And I have only two hours left!\"",
      "\"I am strong,\" said Sam. \"I will push!\"\nSam gave the sleigh two big pushes. It did not move.\nSam gave it two more pushes. It was still stuck!",
      "Then Dad came out in his duck pants.\n\"I will fix it!\" said Dad.\nDad took two steps and slipped on the ice. He slid on his bum and landed head first in the snow!\nSam could only see his two feet sticking up.",
      "Sam looked at Pickle. Pickle looked at Sam.\n\"I have a plan,\" said Sam.\nSam and Pickle jumped onto the back of the sleigh.\n\"Hold your nose with two fingers!\" Sam told Father Christmas.",
      "Pickle lifted his tail and did two HUGE farts.\nBANG! BANG!\nTwo green clouds shot out of the back.\nWHOOSH! The sleigh and the two reindeer flew up into the sky!",
      "Every time the sleigh slowed down, Pickle did two more farts.\nThey went to all two hundred houses in just two minutes!\n\"That is the fastest I have ever gone!\" said Father Christmas. \"And the stinkiest!\"",
      "In the morning, there were two presents for Sam and two presents for Pickle.\nThe tag said: \"To my two best helpers.\"\nDad came in with snow in his beard. \"Did I miss it?\" he said.\nThen Pickle's tummy made a funny noise.\n\"Oh no!\" shouted Sam. \"Not two more!\""
    ]
  }
];
