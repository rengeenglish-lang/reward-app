/** A1: Bounce and Rhyme, Captain Crumb (comics), Nora No, Old Bear and Mouse. */
import { series } from './levels.js';
const L = { level: 'A1', age: '5–7' };

export const lv1a = [
...series({ ...L, id: 'bounce', name: 'Bounce and Rhyme' }, `
# The Moose on the Loose | wood | forest land cow:450:1.8 hat:450:.7:-320
@ road city cow:450
There's a cow on the loose! She got out of the zoo! She has got a red hat and she's looking for you!
@ city road cow:300 bus:640:.8
She got on the bus and she sat on Aunt Sue. "Excuse me," said Sue. "Is that seat meant for moo?"
@ inside shelves cow:450
She went to the library, went to a shop, and tried on nine jumpers and one yellow top.
@ inside cow:300 cake:600 girl:760:.8
She sat in a café. She asked for some tea, and ate the whole menu, from A down to Z.
@ city road man:200 cow:460 woman:700
"Oh, catch her!" "Oh, stop her!" they all had to shout. But who left the gate of the cow open? Out!
@ hills land cow:300 girl:600
"It's me," said small Anna. "I opened the door. She's never had fun, not one minute, before."
= Moo! (That means thank you.)
# Ten Tired Teachers | teal | corridor man:250:1.2 woman:640:1.2 | Numbers
@ inside board:450:.8 man:250 woman:650
Ten tired teachers were drinking their tea. One fell asleep with his cake on his knee.
@ inside desk:450 man:250 woman:650
Nine tired teachers were marking a test. One closed her eyes for a minute of rest.
@ inside shelves old:450
Eight tired teachers were reading a book. One gave a snore. All the library shook!
@ hills land football ball:450 man:600
Seven went out for a football game. One missed the ball and forgot his own name.
@ inside bed:300 bed:640
Six, five and four climbed up into a bed. "Just till the bell rings again," they all said.
@ inside boy:250 girl:450 boy:650
Three, two and one... and the children all grin. "Shhh! Let them sleep. We can let ourselves in!"
= Ring, ring! Zzz.
# If My Dog Drove the Car | day | road car:450:1.6 dog:450:.7:-150
@ road car:450:1.2
If my dog drove the car, we would never go far. We would stop at each tree, every one that there are.
@ road hills car:300 cat:640
If my dog saw a cat, he would turn left, like that! And we'd all bump our heads and go flat on the mat.
@ city road car:300 bus:680:.7
He would bark at the bus. He would bark at the train. He would open the window and bark at the rain.
@ sea land car:300 dog:600
If my dog drove the car, we would go to the sea. He would run in the waves and shake water on me.
@ hills land dog:300 boy:600
"But dogs can't drive cars," said my dad with a smile. "So he sits in the back, and he sleeps for a while."
@ night stars road car:450 dog:450:.6:-120
But who is that now, in the middle of night, with his paws on the wheel, and his hat, and the light?
= Woof! Beep, beep!
# My Soup Is Too Hot | mars | inside pot:450:1.8 dragon:700:.4
@ inside boy:250 cup:600
"My soup is too hot!" "Then just blow it," said Mum. So I blew, and I blew, till I hurt my left thumb.
@ inside boy:250 pot:600
The soup flew away. It went over the wall. It landed on Dad, who was not pleased at all.
@ inside man#:300 pot:600
"This soup is too cold!" said my dad with a frown. "And why is there soup coming down on my crown?"
@ inside dragon:600:.8 boy:200
So we called for a dragon, a friendly old chap. He put on his glasses. He took off his cap.
@ inside dragon:300:.8 pot:640
He breathed very softly, a small puff of heat. "That's perfect," he whispered. "Now, please, may I eat?"
@ inside boy:200 man:400 dragon:680:.7
So Monday is soup night. We don't blow at all. The dragon does that, and he sits in the hall.
= More soup, please!
# The Very Loud Mouse | dusk | inside mouse!:450:2 notes:680:1:-60
@ inside mouse:450
A mouse had a voice that was louder than ten. She whispered "Good morning" and woke Big Ben.
@ inside mouse!:250 cat!:600
The cat heard her sneeze, and he jumped out of bed. "I thought it was thunder!" the poor kitty said.
@ inside mouse(:450
"Be quiet!" they told her. "Be quiet, small mouse!" So she lived all alone in a cold little house.
@ storm sea waves ship:450:.8
But one foggy night came a ship in the dark. It was close to the rocks. It was near, near the park!
@ storm sea lighthouse:650 mouse!:250:1.2
The light had gone out! So she ran to the shore, and she shouted out "STOP!" with a terrible roar.
@ dawn sea ship:300:.7 mouse:640
The ship heard her voice, and the ship turned about. And now, when she wants to, she's welcome to shout.
= GOOD NIGHT! (Sorry.)
# Pancakes for a Giant | sand | hills land man:330:1.5 cake:680
@ hills land house:600:.5 man:300:1.5
A giant named Lou had a mouth like a cave. He wanted some pancakes, and I had to be brave.
@ inside boy:250 egg:500 egg:600 egg:700
I needed some eggs, so I asked every hen. They gave me a hundred, and after that ten.
@ inside boy:250 bottle:600
I needed some milk, so I asked every cow. They said, "For a giant? You'll need a lot now!"
@ road boy:200 pot:600:1.6
I mixed it all up in a swimming pool, wide. I stirred with a tree, and I nearly fell inside.
@ hills land man!:300:1.4 cake:640:1.4
He ate up the lot in one bite, with a grin. He wiped off the jam from his mile-wide chin.
@ hills land man:300:1.4 boy:600:.6
"Delicious!" said Lou. "You're a very good cook. Tomorrow it's lunchtime." Oh dear! Where's my book?
= What do giants have for lunch?
# The Bed That Ran Away | night | stars moon:680 hills land bed:450:1.7
@ night inside bed:450
My bed has four legs, and last night it stood up. It stepped on my slippers. It knocked down my cup.
@ night city road bed:450
It ran down the stairs and went out of the door, with me in pyjamas, and shouting for more.
@ night forest land bed:450 owl:720
We ran through the woods, and an owl gave a hoot. We ran past a fox in a very smart suit.
@ night hills land bed:300 bed:650:.8
We came to a hill where the other beds play. They jump on each other! They do it all day!
@ dawn hills land bed:450 boy:700
"It's morning!" I said. "Take me home, if you please!" It ran like a horse, with the grass to its knees.
@ day inside bed:450 woman:180
"You look tired," said Mum. "Did you sleep well, my dear?" My bed gave a wink, and I grinned, ear to ear.
= Giddy up, bed!
# A Sneeze in the Breeze | rose | hills land elephant:450:1.8 leaf:720
@ hills land elephant:450
An elephant sneezed. It was only one sneeze. But it blew all the leaves off the tops of the trees.
@ hills land tree:300 bird!:600
It blew every bird from its nest to the ground. It blew all the sheep on the hill round and round.
@ hills land man:250 hat:560:1:-150
It blew off the hat of the king in his car. It blew off his trousers. They went very far.
@ sea ship:450 clouds
It blew on the sea, and it pushed every boat from England to China, as fast as a goat.
@ inside elephant(:300 girl:640
"I'm sorry," he said. "It's the pepper, you see." "Then don't," said small Mia, "put any on me!"
@ hills land elephant!:450:1.2
"I won't," said the elephant. "Now I feel fine. Ah... ah... oh no... ah..." Quick, hold on to the line!
= ATCHOO!
# Who Put the Sheep in the Lift? | teal | corridor sheep:450:1.8
@ corridor boy:300 sheep:600
Who put the sheep in the lift? "Not me," said the boy from floor three.
@ corridor old:300 sheep:600
Who put the sheep in the lift? "Not I," said the man in the tie.
@ corridor woman:250 sheep:460 sheep:680
There are two of them now in the lift! "Oh dear!" said the lady with ear-rings, up here.
@ corridor sheep:200 sheep:420 sheep:640
There are three! There are four! There are ten! "They keep pressing the buttons again and again!"
@ city clouds tall:450:1.2 sheep:450:.6:-330
They went to the top, to the roof, for the view. They could see their own hill. They could see London Zoo.
@ corridor sheep:300 sheep:560
Who put the sheep in the lift? "Baa. We did it. It's quicker than stairs," said the sheep.
= Going down!
# The Snail Who Was Late | wood | hills land snail:450:2.2 watch:740:.7
@ hills land snail:300 cake:640
"A party!" said Snail. "It's at Beetle's, at three!" He brushed all his shell, and he drank up his tea.
@ hills land snail:450
He went past a stone. He went past a tall flower. That took him, I'm sorry to tell you, an hour.
@ dusk sun:680 hills land snail:450
He went past a leaf, and the sun started sinking. "I may be a little bit late, I am thinking."
@ night stars moon:680 land snail:450
He went the whole night, and he went the next day. "I hope there is cake," Snail continued to say.
@ hills land snail:250 bug:600
He knocked. "Oh, dear Snail!" Beetle said. "You're so late! My party was Monday, and now it's Thursday, at eight!"
@ hills land snail:250 cake:450 bug:680
"But you're just in time for my next one," he cried. "It's one year from now! Come and wait here inside."
= Happy birthday, Beetle!
`.replace('football ball', 'ball').replace('# The Moose on the Loose', '# The Cow on the Loose').replace('| forest land cow:450:1.8 hat:450:.7:-320', '| hills land cow:450:1.8 hat:450:.7:-255').replaceAll('Numbers', 'Stories')),
...series({ ...L, id: 'crumb', name: 'Captain Crumb', comic: 1 }, `
# Captain Crumb Finds a Map | sand | sea ship:300:1 pirate:640:1.5
@ sea clouds pirate:300 bird:640
pirate> I am Captain Crumb! I am very scary!
bird> He is scared of mice.
@ sea pirate:300 bottle:650
pirate> Look! A bottle!
@ sea map:450
* There is a map in it.
---
@ sea map:600:.8 pirate:250
pirate> X is the treasure! It is gold!
@ sea ship:450
bird> Turn left!
@ sea ship:450
pirate> That is right.
---
@ sun:680 sea palm:650 pirate:300 bird:480
pirate> One, two, three... ten steps!
@ sea land pirate:450
!450 DIG!
@ sea land chest:560 pirate:250
pirate> A box!
---
@ sea chest:450:1.4 pirate:200 bird:700
bird> Open it! Open it!
@ sea cheese pizza:560 pirate!:300
pirate> It is not gold. It is PIZZA!
bird> It is better than gold!
= Yum ho ho!
# The Ghost Ship | night | stars moon:680 sea ship:450:1.4 ghost:200
@ stars moon:640 sea ship:450:.7
* A ship comes. It has no lights.
@ stars sea pirate!:300 bird:600
pirate> A g-g-ghost ship!
@ stars sea ghost:450
ghost> Whoooo!
---
@ stars sea pirate!:250 ghost:640
pirate> Do not eat me! Eat the bird!
bird> Hey!
@ stars sea ghost(:450
ghost> I don't eat birds.
@ stars sea ghost:450
ghost> I am lonely.
---
@ stars sea pirate:300 bird:480 ghost:680
pirate> You want a friend?
ghost> Yes, please.
@ stars sea pirate:300 ghost:620
pirate> Can you cook?
ghost> I make soup!
---
@ inside pirate:200 pot:450 ghost:680
pirate> This soup is good!
ghost> It is boo-berry.
@ stars moon:300 sea ship:560:.8
bird> Oh, no. A funny ghost.
= Boo-berry soup!
# The Big Fish | deep | sea pirate:190:1.2 whale:600:1
@ day sea boat:450:.9
* Captain Crumb is fishing.
@ day sea pirate:300 bird:620
pirate> I want a BIG fish.
bird> Be careful!
---
@ day sea pirate!:300
!600 PULL!
@ day sea waves pirate!:450
pirate> It is very strong!
@ day sea bird!:450
bird> It is very BIG!
---
@ deep sea whale:450:1.4 pirate!:150
whale> Excuse me. That is my hat.
@ sea pirate:300 hat:600
pirate> Oh. Sorry!
---
@ sea whale:560:1.2 pirate:150
whale> Are you hungry? I know a good café.
@ inside pirate:200 whale:600:.9
pirate> Chips for two, please!
= And one very big cup of tea.
# Captain Crumb Is Lost | dusk | stars sea ship:450:1.5
@ sea pirate:300 bird:620
bird> Where are we?
pirate> In the sea.
@ sea compass:560 pirate:250
pirate> North is... up?
@ sea bird#:450
bird> Oh, Captain.
---
@ ice snow sea ship:450:.8
* It is very cold.
@ ice snow land penguin:600 pirate:300
penguin> Hello! This is the South Pole.
pirate> I want the beach!
---
@ sand dunes pirate:300 bird:600
* It is very hot.
@ sand dunes snake:560 pirate!:250
snake> Thisss is a desert.
@ sand dunes pirate(:450
pirate> There is no sea!
---
@ day hills land house:600 pirate:250
pirate> I know this house!
@ day hills land old:560 pirate:300
old> You are late for dinner, dear.
pirate> Sorry, Mum.
= Home!
# No Mice! | dim | sea ship:300 mouse:640:1.8
@ inside pirate:300 bird:620
pirate> I am scared of nothing!
bird> Mice?
@ inside pirate!:300 mouse:640
mouse> Hello!
!480 EEEK!
---
@ inside desk:450 pirate!:450:.8:-96 mouse:700
pirate> Go away! Go away!
@ inside mouse(:450
mouse> But I am nice.
@ inside pirate:450
pirate> Are you?
---
@ storm waves ship:450:.7
!450 CRACK!
@ inside puddle:560 pirate!:300
pirate> A hole! Water!
@ inside mouse:450
mouse> I can help!
---
@ inside mouse:450 puddle:450
* The mouse sits in the hole. The water stops.
@ inside pirate:300 mouse:600
pirate> You are my new best sailor!
mouse> Can I have cheese?
= All the cheese you want.
# The Pirate School | teal | board:600:.9 land pirate:250:1.4
@ inside board:600:.7 pirate:250
pirate> Good morning, pirates! Say ARRR!
@ inside girl:250 boy:450 girl:650:1:0:gold
girl> ARRR!
boy> ARRR!
---
@ inside pirate:300 broom:600
pirate> Lesson one: pirates don't wash.
@ inside girl:450
girl> My mum says I must.
@ inside pirate:450
pirate> OK. Pirates wash a bit.
---
@ inside pirate:300 bed:600
pirate> Lesson two: pirates don't sleep!
@ inside boy:450
boy> I sleep nine hours.
@ inside pirate:450
pirate> So do I.
---
@ inside pirate:250 book:600
pirate> Lesson three: pirates don't read books.
@ inside girl:300 pirate:600
girl> How do you read a map?
pirate> ...Lesson three: read books!
= ARRR! Good lesson!
# The Red Pirate | mars | sea pirate:250:1.3 woman:640:1.3:0:red
@ sea ship:250:.5 ship:650:.6
* A red ship is coming.
@ sea woman:450:1.1:0:red
woman> I am Red Rita! Give me your gold!
@ sea pirate!:450
pirate> We have no gold!
---
@ sea woman#:300:1:0:red pirate:640
woman> Then fight!
pirate> With what?
@ sea pirate:300 bird:640
bird> With jokes!
---
@ sea pirate:300 woman:640:1:0:red
pirate> Why is the sea wet?
woman> I don't know.
@ sea pirate:450:1.1
pirate> Because the sea weed!
---
@ sea woman:450:1.1:0:red
!450 HA HA HA!
@ sea woman:300:1:0:red pirate:620
woman> Stop! Stop! You win!
pirate> Do you want some pizza?
= Jokes are better than swords.
# Bird Is Sick | rose | inside bed:450:1.4 bird(:450:1.2:-60
@ inside bird(:560 pirate:250
bird> I feel bad.
pirate> Oh no! My poor Bird!
@ inside pirate:300 pot:600
pirate> I can make fish soup.
@ inside bird#:450
bird> No fish soup!
---
@ inside pirate:300 notes:600
pirate> I can sing for you!
!600 LAAAA!
@ inside bird(:450
bird> Now my ears are sick.
@ inside pirate(:450
pirate> What can I do?
---
@ inside bed:600 bird:600:1:-60 pirate:250
bird> Can you sit here?
@ night inside bed:600 bird:600:1:-60 sit:300
* So the Captain sat there all night.
---
@ day inside bird:600 pirate:250
bird> I am well! Thank you!
@ day inside pirate(:300 bird:600
pirate> Good. Now I feel bad.
bird> I can make fish soup!
= Oh no!
# X Marks the Spot | wood | forest land map:450:1.8
@ forest land pirate:250 map:600:.8
pirate> The treasure is under the big tree.
@ forest land tree:600:.9 pirate:250
pirate> This one!
@ forest land bird:450
bird> Or this one? Or this one?
---
@ forest land pirate:250 
!560 DIG! DIG!
@ forest land shoe:560 pirate:250
pirate> An old shoe.
@ forest land pirate:250 
!560 DIG!
---
@ forest land bones:600:.7 pirate!:200
pirate> A dinosaur!
@ forest land worm:450:1.4
worm> Please stop. This is my bedroom.
---
@ forest land pirate:200 bird:400 worm:650:1.3
pirate> Where is the treasure?
worm> You ARE standing on it.
@ forest land flower:600 pirate:300
worm> My garden!
pirate> It is beautiful.
= Not all treasure is gold.
# Captain Crumb Goes Home | dusk | sun:650 sea ship:450:1.3
@ sea pirate:300 bird:620
pirate> I am tired of the sea.
bird> Let's stop!
@ hills land house:600 pirate:250
pirate> A little house! No waves!
---
@ inside bed:560 pirate:250
pirate> A bed that does not move!
@ night inside bed:450 
* But he can't sleep.
@ night inside pirate(:450
pirate> It is too quiet.
---
@ night inside pirate:300 puddle:560
* He puts water on the floor.
@ night inside bird#:450
bird> What are you doing?
@ night inside pirate:450
pirate> It's nice now!
---
@ dawn hills land pirate:300 bird:620
bird> You want the sea.
pirate> I want the sea.
@ dawn sun:650 sea ship:450:.9
!450 YO HO HO!
= Home is a ship.
`.replace('cheese pizza', 'pizza')),
...series({ ...L, id: 'nora', name: 'Nora No' }, `
# Nora Says No | rose | inside girl#:450:1.9
@ inside girl#:450
Nora has a favourite word. The word is NO. She can say it very, very loudly.
@ inside woman:250 girl#:600
"Put your shoes on, Nora." "NO!" said Nora. So she went to school in her socks.
@ inside girl#:300 pizza:600
"Eat your lunch, Nora." "NO!" said Nora. Her tummy said something too. It said "Grrr".
@ inside boy:250 girl:600
"Do you want to play with me?" asked Omar. Nora opened her mouth.
@ inside girl!:450:1.1
And no "no" came out. She had used them all! There were no more left.
@ hills land girl:300 boy:560 ball:700
"Y... y... yes?" said Nora. It was a funny little word. It was a good one.
= Yes! (And sometimes no.)
# Nora Cuts Her Hair | sand | inside girl:300:1.7 wig:640:1.6
@ inside mirror:600 girl:300
Nora looked in the mirror. "My hair is too long," she said. "I can fix that."
@ inside girl:450
Snip! She cut a bit on the left. Then the right side was too long.
@ inside girl:450
Snip! She cut a bit on the right. Then the left side was too long. Snip! Snip!
@ inside mirror:600 girl!:300
Nora looked in the mirror again. A hedgehog looked back.
@ inside woman!:300 girl(:600
"Nora! Your hair!" said Mum. "It was the cat," said Nora. The cat was not happy.
@ inside cat:300 girl:560 hat:560:.6:-205
Nora wore a hat for a month. The cat had a very short tail that month too.
= It grows back!
# Nora and the Bad Word | teal | inside girl!:300:1.6 old:640:1.6
@ inside man:300 girl:600
Dad hit his thumb with a hammer. He said a word. It was a new word for Nora.
@ inside girl:450
It was short. It was round. It felt nice in her mouth. She said it to her bear.
@ corridor girl:300 boy!:600
She said it to Omar. She said it to the teacher. She said it to the head teacher!
@ inside man:250 girl:450 woman#:680
Dad came to school. His face was red. "Where did you learn that word?" asked the head teacher.
@ inside man!:300 girl:600
Everybody looked at Nora. Nora looked at Dad. Dad looked at his shoes.
@ road city man:300 girl:560
"I learned it from a parrot," said Nora. Dad bought her a very big ice cream.
= Pickles! (Not the real word.)
# Nora's Shop | day | road house:600 girl:250:1.3
@ road girl:300 desk:600
Nora wanted some money. So she put a table in the street and made a shop.
@ road girl:250 desk:600 shoe:560:.6:-96 clock:680:.4:-96
She sold Dad's shoes for one coin. She sold the kitchen clock for two.
@ road girl:250 desk:600 lamp:600:.6:-96 old:760
She sold the lamp to Mrs Hill. Mrs Hill was very pleased.
@ road girl:250 baby:560
"How much is the baby?" asked Mrs Hill. "He's my brother," said Nora. "Five coins."
@ road woman!:300 baby:560 girl:700
"NORA!" said Mum. It took them all day to get everything back.
@ inside girl:300 baby:560 heart:440:.4:-140
"I'm glad nobody bought you," Nora told the baby. "You were too cheap."
= The shop is closed.
# Nora Runs Away | wood | road hills girl:350:1.5 bag:600:1.2
@ inside girl#:300 bag:600
"Nobody understands me," said Nora. "I'm going to live in the forest." She packed a bag.
@ inside girl:250 bear:460:.6 book:620:.7 pizza:760:.6
She packed her bear, three books and some pizza. She did not pack any socks.
@ road house:250 girl:600
"Goodbye for ever!" she told Mum. "Goodbye," said Mum. "Dinner is at six."
@ hills land tree:560 girl:350
Nora went to the end of the garden. It was far. She sat under the tree and ate the pizza.
@ dusk hills land tree:560 girl(:350
It got dark. Something went "Hoo". Nora looked at her watch. It was five to six.
@ inside girl:300 woman:600 cup:450
"I came back to say hello," said Nora. "That's nice," said Mum. "Wash your hands."
= Maybe tomorrow.
# Nora Tells a Lie | storm | inside girl:300:1.6 elephant:640:1
@ inside rubbish:450 girl!:250
Crash! Nora broke Mum's blue plate. "Who did this?" called Mum.
@ inside woman:250 girl:600
"An elephant," said Nora. "He came in through the window."
@ inside woman:250 girl:600
"What did he want?" asked Mum. "Bananas," said Nora. "And then he sat on the plate."
@ inside woman:300 girl(:600
"I see," said Mum. "Then we can't have a party on Saturday. The elephant may come back."
@ inside girl(:450
Nora thought about the party. She thought about the cake. "It was me," she said, in a small voice.
@ inside woman:300 girl:600 elephant:780:.4
"I know," said Mum, and she smiled. And then something big ate a banana, just outside.
= Crunch, crunch.
# Nora in the Snow | ice | snow hills land girl:300:1.4 snowman:640:1.4
@ snow hills land girl:450
It snowed all night. In the morning Nora went out with Dad's hat and Mum's best scarf.
@ snow hills land girl:250 snowman:560
She made a snowman. "You look cold," she said. "I can help."
@ snow hills land girl:250 snowman:450 fire:680
She made him a hot cup of tea. She put him next to a nice, warm fire.
@ hills land girl:250 puddle:560 hat:560
The snowman got thinner and thinner. Then he was a hat and some water.
@ hills land girl(:300 man:600
"I only wanted to be kind," said Nora. "I know," said Dad. "Ask him first, next time."
@ snow hills land snowman:600 girl:250
So she made a new one. "Would you like some ice cream?" she asked. He looked very happy.
= Brrr! Perfect!
# Nora Is the Teacher | dawn | board:600:.9 land girl:250:1.4
@ inside board:600:.7 woman:250
The teacher had a cold and no voice at all. "Who can help me today?" she wrote on the board.
@ inside board:600:.7 girl:250
"ME!" said Nora. She stood at the front. "Sit down," she said. "First lesson: jumping."
@ inside boy!:300 girl:560:1:0:gold
They jumped. "Second lesson: animal noises!" You could hear it in the next street.
@ inside boy:300 girl:560:1:0:gold frog:740:.6
"Third lesson: frogs," said Nora, and she opened her bag.
@ corridor girl!:450 frog:200:.6 frog:660:.6
It took an hour to catch the frogs. Nora's voice got smaller and smaller, and then it was gone.
@ inside woman:300 girl:600
The teacher looked at Nora. Nora looked at the teacher. They both drank hot tea with honey.
= Thank you, teachers.
# Nora and the New Baby | rose | inside baby:600:1.8 girl:270:1.4
@ inside woman:300 baby:560
"This is your new brother," said Mum. Nora looked at him. He was red, and he had no teeth.
@ inside girl:300 baby:560
"Is he finished?" asked Nora. "He looks like a potato."
@ night inside baby!:450:1.4
He cried on Monday. He cried on Tuesday. He cried on Wednesday, all night.
@ inside girl#:300 box:560
Nora got a box. She wrote on it: PLEASE TAKE HIM BACK TO THE HOSPITAL.
@ inside girl:300 baby:560
Then the baby looked at her. He took her finger in his tiny hand. And he smiled.
@ inside girl:330 baby:520 heart:430:.4:-150
Nora looked at the box for a long time. Then she wrote on it: HANDS OFF. HE'S MINE.
= My potato.
# Good Night, Nora | night | stars moon:650 bed:450:1.4 land
@ night inside man:250 girl:600
"Bed time, Nora," said Dad. "NO," said Nora. "I'm not tired. I'm never tired."
@ night inside girl:300 cup:600
She needed some water. Then she needed the toilet. Then she needed some more water.
@ night inside girl:300 book:600:1.2
She needed one story. Then she needed another one, because the first one was too short.
@ night inside girl:300 monster:640:.8
She needed Dad to look for monsters. There was one. It was asleep. "You see?" said Dad.
@ night inside man:300 bed:600
"Dad?" said Nora. "Do fish sleep?" Dad did not answer. Dad was asleep on the floor.
@ night inside girl:300 man:560
Nora put her blanket on him. "Good night, Dad," she said. "You were very tired."
= NO! ...Zzz.
`),
...series({ ...L, id: 'oldbear', name: 'Old Bear and Mouse' }, `
# The First Snow | ice | snow forest land bear:300:1.6 mouse:620:1.4
@ ice snow forest land mouse:600
Mouse knocked on Old Bear's door. "Wake up!" she said. "It is snowing!"
@ inside bear(:450
"I am asleep," said Old Bear. "Bears sleep in winter. Come back in spring."
@ inside bear:250 mouse(:600
"But I want to show you," said Mouse. "It is my first snow." Her voice was very small.
@ ice snow forest land bear:300 mouse:600
Old Bear put on his big red scarf. They stood in the white, quiet forest.
@ ice snow forest land bear:300 mouse:600
"It is like the whole world is a clean page," said Mouse. Old Bear had never seen snow before.
@ ice snow stars land bear:330 mouse:530
He had slept every winter for sixty years. "Thank you for waking me up," he said.
= Snow is best with a friend.
# The Letter | dusk | hills land house:640 bear:280:1.4 letter:480:.6
@ hills land bear(:300 house:600
Every morning Old Bear looked in his letter box. Every morning it was empty.
@ hills land mouse:300 bear(:600
"What is the matter?" asked Mouse. "Nobody writes to me," said Old Bear.
@ inside mouse:300 letter:600
Mouse ran home. She wrote a letter. It was a very good letter. She gave it to Snail.
@ hills land snail:450:1.3
"Please take this to Old Bear. It is urgent," said Mouse. "I'll run," said Snail.
@ hills land bear:300 mouse:560
They waited. "What does the letter say?" asked Old Bear. "It says: You are my best friend," said Mouse.
@ hills land bear:300 mouse:560
"That is a very good letter," said Old Bear. So they waited happily for four days.
= It came on Friday.
# The List | sand | inside paper:450:1.6 bear:220:1.1
@ inside bear:300 paper:600
Old Bear made a list for Saturday. 1. Clean the house. 2. Wash the windows. 3. Cut the grass.
@ inside mouse:300 bear:600
"Where is number four?" asked Mouse. "What is number four?" said Old Bear.
@ inside mouse:300 bear:600
"Sit in the sun and do nothing," said Mouse. "That is not a job," said Old Bear.
@ hills land mouse:300 bear:600
"It is a very hard one," said Mouse. "Most people can't do it." So Old Bear wrote it on the list.
@ sun:640 hills land bear:330 mouse:560
"We should start with the hardest one," said Old Bear. They sat in the sun and did nothing.
@ dusk sun:640 hills land bear:330 mouse:560
They did it all day. In the evening Old Bear looked at his list. "One done," he said proudly.
= Tomorrow, number four again.
# The Scary Noise | night | stars forest land bear:300:1.5 mouse:600:1.3
@ night inside bear:300 mouse:560
"There is a noise outside," said Mouse. "Are you scared?" "No," said Old Bear. "Are you?"
@ night inside bear:300 mouse:560
"No," said Mouse. "I am only holding your hand because it is cold." "Mine is cold too," said Old Bear.
@ night stars forest land bear:300 mouse:560
They opened the door. Tap, tap, tap! It came from behind the tree.
@ night stars forest land bear!:300 mouse!:560
"You go first," said Mouse. "You are bigger." "You go first," said Old Bear. "You are faster."
@ night stars forest land hen:640 bear:200 mouse:400
They went together. It was Hen. "I am lost," she said, "and I am so scared!"
@ inside bear:200 mouse:420 hen:660
"Come in," said Old Bear. "We are not scared at all." And they all sat very close together.
= It was only cold hands.
# The Swing | wood | hills land tree:600:1.3 bear:250:1.4
@ hills land tree:560 mouse:250
Old Bear made a swing for Mouse. He tied it to the big apple tree.
@ hills land tree:560 mouse:560:1:-60
"Higher!" said Mouse. "Higher!" She could see the river. She could see the hills.
@ hills land mouse:300 bear:600
"Now you," said Mouse. "I am too big," said Old Bear. "I will break it."
@ hills land mouse:300 bear:600
"Did you never have a swing? Not when you were small?" "I was never small," said Old Bear sadly.
@ night stars land mouse:300 log:600
That night, Mouse worked and worked. She used two ropes and a very thick log.
@ hills land log:500:1.2:-40 bear:500:1:-90 mouse:200
"Higher!" said Old Bear the next day. "Higher!" And for a minute, he was small.
= Higher!
# A Cake for Fox | rose | inside cake:450:1.8 fox:200 mouse:700
@ hills land fox:600 mouse:300
There was a new neighbour in the forest. It was Fox. "Foxes eat mice," said Hen.
@ inside mouse:300 bear:600
"I am a mouse," said Mouse. "Then I will come with you," said Old Bear. They made a cake.
@ hills land house:600 mouse:200 bear:380
They knocked on Fox's door. Mouse stood behind Old Bear. Old Bear stood behind the cake.
@ inside fox(:450
The door opened. Fox had red eyes. "Nobody ever comes here," he said. "They all run away."
@ inside fox:250 cake:450 mouse:640
Mouse stepped out. "Do you eat mice?" she asked. "I eat soup," said Fox. "Mice are too noisy."
@ inside fox:200 bear:440 mouse:680
They ate the whole cake. "Do you like stories?" asked Mouse. Fox knew a hundred.
= Welcome, Fox.
# The Lost Button | teal | inside bear:300:1.5 orb:640:.4
@ inside bear(:450
"My button is gone," said Old Bear. "My mother gave me this coat. All the buttons are from her."
@ forest land bear:300 mouse:560
They looked in the forest. They found a white button. "Mine was brown," said Old Bear.
@ hills land bear:300 mouse:560
They looked on the hill. They found a brown button with two holes. "Mine had four," said Old Bear.
@ sea land bear:300 mouse:560
They looked by the river. They found a big one, a small one and a blue one. But they were all wrong.
@ inside mouse:300 bear!:600
Then Mouse looked in the coat pocket. There was a hole. And in the lining there was a brown button.
@ inside bear:300 mouse:560 star:760:.5
"It was with me all the time," said Old Bear. He put all the other buttons on a ribbon for Mouse.
= Four holes. Just right.
# Mouse Is Angry | mars | hills land mouse#:560:2 bear(:250:1.3
@ hills land bear:300 pizza:600:.6 mouse:760
Old Bear ate the last piece of pie. It was Mouse's piece. "Oh," he said. "I forgot."
@ hills land mouse#:450:1.2
"You ALWAYS forget!" said Mouse. She went home. She shut the door. Bang!
@ inside mouse#:450
She was angry in the morning. She was angry in the afternoon. It was very boring.
@ hills land bear(:450
Old Bear picked some apples. He made a pie. He burned it. He made another one.
@ hills land bear(:300 cake:480 mouse:680
"I am sorry," he said. "This one is all for you." Mouse looked at the pie. It was enormous.
@ inside bear:300 cake:480 mouse:640
"I can't eat all this," said Mouse. "I need help." And Old Bear remembered to bring two spoons.
= Half and half.
# The River | deep | sea bear:280:1.4 mouse:600:1.3
@ day sea land bear:450
Old Bear could not swim. He was a bear, and he was old, and nobody knew. It was a secret.
@ day sea mouse:300 bear:600
"Come in!" called Mouse. "The water is lovely!" "I am not hot," said Old Bear. He was very hot.
@ day sea mouse:300 bear:600
Mouse looked at him. She did not laugh. "I will tell you a secret," she said.
@ day sea mouse:450
"I could not swim last year. I was scared. Frog showed me. You start with one foot."
@ day sea bear!:300 mouse:560
Old Bear put one foot in. Then two. Then his tummy. "It is wet!" he said.
@ day sea bear:330 mouse:330:1:-160
By September he could swim to the other side. Mouse sat on his nose and told him where to go.
= One foot first.
# When Mouse Went Away | dusk | sun:640 hills land bear:450:1.6
@ hills land mouse:300 bear:600 bag:450:.6
"I am going to see my grandmother," said Mouse. "I will be away for ten days."
@ hills land bear(:450
On day one, Old Bear cleaned the house. On day two, he cleaned it again. It was very quiet.
@ inside bear(:300 cup:560 cup:680
On day three, he made two cups of tea. Then he remembered. He drank them both.
@ hills land bear:300 paper:600
On day four, he started to write things down. "A leaf fell on my nose. I must tell Mouse."
@ dusk hills land bear:450
On day nine he had thirty-one things on his list. On day ten he sat by the road, very early.
@ hills land mouse:300 bear:560
"I missed you!" said Mouse. "Did anything happen?" "Sit down," said Old Bear. "A leaf fell on my nose."
= And then what happened?
`),
];
