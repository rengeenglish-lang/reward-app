/** A1: Ask Professor Owl, Dino School (comics), Tiny Twists. */
import { series } from './levels.js';
const L = { level: 'A1', age: '5–7' };

export const lv1b = [
...series({ ...L, id: 'owl', name: 'Ask Professor Owl', kind: 'Non-fiction', category: 'Science' }, `
# Why Is the Sky Blue? | day | clouds hills land owl:450:2.4
@ day hills land owl:300 girl:600
"Professor Owl, why is the sky blue?" "Good question!" says Professor Owl. "Let's start with the sun."
@ day sun:640 hills land
Light from the sun looks white. But it has all the colours in it: red, orange, yellow, green, blue and violet.
@ day clouds
The light comes down through the air. The air is made of tiny, tiny bits. You can't see them.
@ day clouds hills land
Blue light hits the tiny bits and jumps all over the sky. So blue comes to your eyes from everywhere.
@ dusk sun:640 hills land
In the evening the light comes a long, long way. The blue is lost, and we see red and orange.
@ dusk sun:640 hills land owl:300 girl:600
"So the sky is a big light show?" "Every day," says Professor Owl. "And it is free."
= Look up!
# Why Do Cats Purr? | room | inside cat:450:2 | Animals
@ inside cat:300:1.2 owl:640
"Professor Owl, why do cats purr?" "Come here," says Professor Owl. "But not too near the cat."
@ inside cat:450:1.3
A cat can purr when it breathes in and when it breathes out. That is why it does not stop.
@ inside girl:300 cat:560
Cats often purr when they are happy. They like a warm lap and a soft hand.
@ inside cat:300:1.2 cat:560:.6
A mother cat purrs to her kittens. They can't see or hear when they are born, but they can feel it.
@ inside cat(:450:1.2
Sometimes a cat purrs when it is hurt or scared. It may help the cat to feel better.
@ inside lion:300 cat:640
Can a lion purr like a cat? No. Lions roar. Cats purr. Nobody can do everything.
= Purrrrr.
# How Do Bees Make Honey? | sand | sun:660 hills land bee:300:1.7 flower:640:1.6 | Animals
@ hills land bee:300 flower:600
A bee goes to a flower. It drinks sweet juice from the flower. The juice is called nectar.
@ hills land bee:450:1.2
The bee has a special honey stomach. It carries the nectar home in it.
@ sand inside bee:250 bee:450 bee:650
At home, the bee gives the nectar to other bees. They pass it from mouth to mouth.
@ sand inside bee:300 bottle:600:1:0:gold
They put it in small holes made of wax. Then they dry it with their wings. Buzz, buzz!
@ snow ice land house:450
Now it is thick, sweet honey. The bees eat it in winter, when there are no flowers.
@ inside spoon girl:300 cup:600
One bee makes less than one small spoon of honey in its whole life. So say thank you!
= Thank you, bees!
# Where Does Poo Go? | teal | inside toilet:450:2
@ inside toilet:560 boy:250
You press the button. WHOOSH! Where does it all go?
@ dim corridor
It goes down a pipe. The pipe goes under your house and under the street.
@ dim inside mouse:600
Many small pipes meet one big pipe. It is dark there, and it does not smell nice.
@ day hills land plant:300 house:600
The water goes to a special place that cleans it. First, big things are taken out.
@ day bubbles slime:450
Then very tiny living things eat the dirt. For them it is a big, lovely dinner!
@ day sea fish:560 birds:300
Now the water is clean. It goes back to the river and the sea. Hello, fish!
= Now wash your hands!
# What Is Inside the Earth? | mars | stars earth:450:2:-100
@ hills land girl:450
What is under your feet? Let's go down, down, down!
@ wood land worm:450:1.2
First there is soil. Worms and seeds live here. It is not very deep.
@ mars rock:300 rock:600
Then there is rock. This part of the Earth is called the crust. It is thin, like the skin of an apple.
@ mars rays rock:450
Under the crust there is a very thick part, the mantle. The rock is so hot that it moves, very, very slowly.
@ mars orb:450:1.8:-60
In the middle there is a ball of hot metal. It is about as hot as the outside of the Sun!
@ day hills land owl:300 girl:600
Nobody has ever been there. We learn about it when the Earth shakes. "It rings like a bell," says Professor Owl.
= Knock, knock, Earth!
# Why Do We Yawn? | dusk | stars moon:660 bed:380:1.2 lion!:640:1.2 land
@ inside boy!:450
Aaaah! You open your mouth, you breathe in, and your eyes close. It is a yawn!
@ inside boy!:250 girl!:450 man!:650
Look out! Yawns jump. When you see a yawn, you often yawn too. Even this page can do it.
@ hills land dog!:300 lion!:600
Dogs yawn. Lions yawn. Fish open their mouths like that too.
@ inside brain:450
Why do we do it? Some scientists think that a yawn makes your brain a little cooler.
@ inside owl:300 paper:600
"We are not sure," says Professor Owl. "It is OK to say: we don't know yet."
@ inside girl!:300 owl:600
Maybe one day you will find out. Did you yawn when you read this book?
= Aaaaaah!
# How Big Was T. rex? | wood | forest land dino:450:2.4:0:red | Animals
@ wood forest land dino:560:1.6:0:red girl:200:.6
T. rex was about twelve metres long. That is as long as a bus!
@ wood tooth:450:1.8
Its longest teeth were as long as bananas. But they were not so good for your lunch box.
@ wood forest land dino:450:1.5:0:red
It had very small arms. It could not clap, and it could not touch its own nose.
@ wood forest land dino:300:1.3:0:red eye:640
It could see very well, and it could smell its dinner from far away.
@ night stars land rock:600 dino(:300:1.2:0:red
Sixty-six million years ago, a huge rock from space hit the Earth. The big dinosaurs died.
@ day hills land hen:450:1.4
But some small ones did not. Their family is still here. Look: birds! Hello, T. rex's little cousin!
= Cluck. I mean, ROAR!
# Why Do Leaves Fall? | sand | hills land tree:450:1.6 leaf:720
@ day sun:640 hills land tree:350
In summer the leaves are green. They are like little kitchens. They make food from sunlight.
@ sand hills land tree:450
In autumn there is less light. The days are short. The kitchens close.
@ sand hills land leaf:300 leaf:560:1:0:red
The green goes away. Now we can see yellow and orange. They were there all the time!
@ sand hills land leaf:250 leaf:450:1:-120 leaf:650:1:-50:orange
The tree lets go of its leaves. It is not sad. It is ready for winter.
@ ice snow hills land tree:450
Without leaves, the tree needs less water, and heavy snow doesn't break it.
@ day hills land tree:450 bird:640
In spring there are new small leaves. "Trees go to bed, too," says Professor Owl.
= Good night, tree.
# What Do Astronauts Eat? | night | stars earth:200:.8 astronaut:560:1.7
@ night stars station:450
Astronauts live in a space station. There is no cooker, no fridge like yours, and no shop!
@ dim inside bag:300 astronaut:600
Their food is in bags. Some of it is dry. They add water, and then it is soup!
@ dim inside astronaut:300 pizza:600:.8:-120
In space, food flies! If you let go of your pizza, it floats away.
@ dim inside astronaut:450
There is no bread. Bread makes crumbs, and crumbs fly into eyes and machines.
@ dim inside astronaut:300 plant:600
Astronauts have grown salad in space. They said it was good.
@ night stars rocket:450
A rocket brings new food, and sometimes ice cream. What would you take?
= Catch your dinner!
# Can Plants Talk? | wood | forest land flower:300:1.8 plant:640:1.6
@ wood forest land tree:300 tree:640
Plants don't have mouths. They can't say hello. But they can send messages.
@ wood hills land plant:300 bug:600
When a hungry insect bites a leaf, some plants make a special smell.
@ wood hills land plant:300 plant:600
Other plants near it "smell" this. They make their leaves taste bad. Yuck!
@ wood hills land bug:300 bee:600
Some smells call for help. Other insects come and eat the hungry ones.
@ wood forest land mushroom:300 mushroom:560:1.2
Under the ground, tree roots meet thin threads of fungus. Some scientists think that trees share things this way.
@ wood forest land owl:300 girl:600
"So the forest is full of news?" "Yes," says Professor Owl. "It is just very quiet news."
= Shhh. Listen.
`.replace('spoon girl', 'girl')),
...series({ ...L, id: 'dino', name: 'Dino School', comic: 1 }, `
# The New Boy | day | hills land school:620 dino:250:1.6
@ hills land school:600 dino(:250
dino> New school. I feel sick.
@ inside board:600:.7 cow:250
cow> Class, this is Rex.
@ inside pig:300 frog:600
pig> He is BIG.
frog> Will he eat us?
---
@ inside dino(:450:1.2
dino> Hello. I don't eat people.
@ inside bunny!:300 pig:600
bunny> That's what they ALL say!
---
@ hills land dino(:450
* At lunch, Rex sits alone.
@ hills land mouse:300 dino:600
mouse> What is in your lunch box?
@ hills land dino:450
dino> Salad.
---
@ hills land mouse:300 dino:600
mouse> SALAD? A dinosaur who eats salad?
@ hills land dino:200 mouse:380 pig:560 frog:740
dino> Do you want some?
frog> He's OK!
= Rex is one of us.
# Hide and Seek | wood | forest land dino:560:1.6 tree:250
@ forest land pig:300 dino:600
pig> Let's play hide and seek!
dino> I love that game!
@ forest land pig:450
pig> One, two, three...
@ forest land dino!:450
dino> Where can I hide?
---
@ forest land tree:450 dino:450:1.3
* Behind a tree?
@ forest land flower:450 dino:450:1.3
* Behind a flower?
@ forest land mouse:560 dino:300
mouse> Rex. We can see you.
---
@ forest land dino(:300 frog:620
dino> I am too big to hide.
frog> I have an idea.
@ forest land dino:300:1.2 leaf:200 leaf:450
!560 TADA!
---
@ forest land pig:250 dino:560:1.4 leaf:640
pig> Where is Rex? I can only see a green hill.
@ forest land pig!:300 dino:600:1.3
dino> BOO!
= Best hill ever.
# Show and Tell | rose | inside board:560:.9 bunny:250:1.3
@ inside cow:450
cow> Today is show and tell!
@ inside bunny:300 cup:600
bunny> This is my cup. I won it for running.
@ inside frog:300 bug:600
frog> This is my bug. Oh. It was my bug.
---
@ inside pig:300 violin:600
pig> I can play this!
!600 SCREECH!
@ inside mouse!:450
mouse> My ears!
@ inside cow:450
cow> Thank you, Pig. Rex?
---
@ inside dino:450
dino> This is an egg.
@ inside dino:300 egg:600:1.3
dino> I found it in the garden.
---
@ inside egg:450:1.4
!450 CRACK!
@ inside dino!:250 dino:560:.5:0:orange cow!:740
dino> It is my baby sister!
cow> No pets in class, please!
= Hello, sister!
# The School Trip | sand | road hills bus:450:1.3
@ road bus:450:.8
* The class is going to the museum.
@ road bus:450:.8 
off> Rex, please sit in the MIDDLE.
---
@ inside bones:450:.9
* They see a big skeleton.
@ inside pig:300 mouse:560
pig> Wow! A dinosaur!
@ inside dino!:450
dino> ...GRANDAD?
---
@ inside bones:560:.8 dino:200
dino> Hello, Grandad. I got a B in maths.
@ inside cow(:300 bunny(:600
cow> Oh, Rex.
bunny> Oh, Rex.
---
@ inside bones:560:.8 dino:200 mouse:330
mouse> Hello, Mr Grandad. Rex is a good friend.
@ inside bones:560:.8 dino:200
* And for a second, the big head seems to smile.
= See you soon, Grandad.
# The Football Match | day | hills land ball:620:1.6 dino:280:1.5
@ crowd land pig:300 dino:600
pig> We need a goalkeeper.
dino> Me?
@ crowd land goal:560 dino:560:1.1
* There is not a lot of goal left.
---
@ crowd land tiger:300 ball:560
tiger> We are the Tigers! We always win!
@ crowd land tiger:300 
!560 SHOOT!
@ crowd land dino:450
dino> Oh, hello, ball.
---
@ crowd land tiger#:300 dino:640
tiger> That's not fair! He is too big!
dino> Sorry.
@ crowd land dino:300 tiger:600
dino> Do you want to change? You can have me.
---
@ crowd land dino:250 tiger:450 pig:650
* They play again. Rex is on nobody's team. He is the judge.
@ crowd land dino:450
!450 PEEEP!
= Five all!
# Spelling Test | dim | inside board:450:1 mouse:240 dino:690
@ inside board:600:.7 cow:250
cow> Spelling test! Write CAT.
@ inside dino(:450
dino> K... A... T?
@ inside mouse:450
mouse> I can't look.
---
@ inside cow:300 dino(:600
cow> Rex, you have one out of ten.
@ hills land dino(:450
dino> The letters dance when I look at them.
@ hills land mouse:450
mouse> Dance?
---
@ hills land mouse:300 dino:600
mouse> My brother has that! He uses colours.
@ inside letters:450 mouse:200 dino:720
* They work with colours, sand and songs.
---
@ inside cow:300 dino:600
cow> Rex! Six out of ten!
@ inside dino:300:1.1 mouse:560
dino> SIX! I got SIX!
mouse> The letters are dancing with YOU now.
= C-A-T. Cat!
# The Birthday Party | rose | inside cake:600:1.4 dino:270:1.5 balloon:720:.6
@ hills land frog:300 dino:600
frog> Come to my party! It's in my pond.
dino> Thank you!
@ inside dino:300 gift:600
dino> What does a frog like?
@ inside dino:450
dino> Flies!
---
@ sea frog:300 pig:500 bunny:700
frog> Where is Rex?
@ sea clouds
!450 SPLASH!
@ sea waves
* There is no water in the pond now.
---
@ hills land dino(:300 frog!:600
dino> Oh no. I'm so sorry.
@ hills land frog:200 pig:400 bunny:600
* Everybody is wet. Everybody is laughing.
---
@ hills land frog:300 dino:620
frog> Best. Party. EVER.
@ hills land puddle:450:1.6 dino:450:1 pig:200 mouse:700
!450 AGAIN!
= Splash!
# The School Play | dusk | stars moon:600:1.4 inside dino:300:1.4 bunny:640:1.3
@ inside cow:300 bunny:600
cow> Our play has a princess, a prince and a dragon.
@ inside pig:300 frog:480 dino:700
* Everyone looks at Rex.
@ inside dino(:450
dino> The dragon. Of course.
---
@ inside dino:450
dino> I want to be the princess.
@ inside bunny:300 mouse:600
mouse> Why not?
bunny> I want to be the dragon!
---
@ inside crowd bunny#:300 crown:680:.5:-85 dino:680
bunny> ROAR! I am a terrible dragon!
@ inside crowd crown:450:.5:-170 dino:450
dino> Oh, help! Oh, help!
@ inside crowd frog:450
frog> I'm here! I'm small!
---
@ inside crowd frog:200 crown:450:.5:-170 dino:450 bunny:700
!450 BRAVO!
@ inside crowd crown:450:.5:-170 dino:450
dino> Thank you. Thank you all.
= A star!
# The Bully | storm | hills land croc#:300:1.6 mouse(:650:1.2
@ hills land croc:300 mouse:600
croc> Give me your lunch, small thing.
@ hills land mouse(:450
mouse> Here.
@ hills land croc:450
croc> See you tomorrow.
---
@ hills land mouse(:300 dino:600
dino> Where is your lunch?
mouse> I'm not hungry.
@ hills land dino:450
dino> Is it Croc?
@ hills land mouse(:450
mouse> Please don't say anything.
---
@ hills land croc:250 mouse:460 dino#:700
croc> Lunch! Now! ...Oh. Hello, Rex.
@ hills land pig:200 frog:400 bunny:600 cow:780
* And behind Rex, there is everybody.
---
@ hills land croc(:450
croc> I never have any lunch. Nobody makes it for me.
@ hills land mouse:300 croc:600
mouse> Then ASK, silly. Do you like cheese?
= Say it. Tell a friend.
# The Last Day of School | dawn | sun:650 hills land school:300 dino:640:1.3
@ inside cow:300 dino:600
cow> Well done, class. Here are your photos.
@ inside photo paper:560 dino:250
dino> I'm only a leg.
@ inside mouse:450
mouse> You are a very nice leg.
---
@ hills land dino(:300 mouse:600
dino> No school for six weeks.
mouse> Hooray! ...Why are you sad?
@ hills land dino(:450
dino> Who will I eat lunch with?
---
@ hills land mouse:300 dino:600
mouse> I live next to you, Rex.
@ hills land house:300:.8 house:640:.5
* It's true. She does.
@ hills land pig:300 frog:600
pig> We all do!
---
@ sun:640 sea dino:300 mouse:300:.8:-170 pig:560 frog:720
!620 SUMMER!
@ dusk sun:640 sea dino:450
dino> I love school. But I love this too.
= See you in September!
`.replace('photo paper', 'paper')),
...series({ ...L, id: 'twist', name: 'Tiny Twists' }, `
# The Three Little Wolves? | wood | forest land house:300:.9 pig:640:1.5
@ hills land pig:200 pig:450 pig:700
Three little pigs made three houses. One was straw, one was wood, and one was brick.
@ hills land wolf:300 house:640
Along came a wolf. "Little pig, little pig, let me come in!" "No!" said the pig.
@ hills land wolf:300 house:640
"Then I'll huff, and I'll puff, and I'll..." The wolf stopped. He sat down on the grass.
@ hills land wolf(:450
"I'll cough," he said. "I have a very bad cold. I only wanted some hot tea."
@ inside pig:250 wolf:560 cup:400
The pigs looked at each other. Then they opened the door and made him soup, and tea, and a warm bed.
@ hills land pig:200 pig:400 wolf:650
Now he is very well, and he builds houses with them. He is the best at making the wind test.
= Huff, puff, thank you!
# The Princess and the Pizza | rose | queen:300:1.5 pizza:640:1.5 inside
@ rain land queen:560 castle:250:.7
One stormy night, a girl knocked on the palace door. "I am a princess," she said. "I am very wet."
@ inside old:300 bed:620
The old queen was not sure. So she put a pizza under twenty beds. "A real princess will feel it," she said.
@ inside bed:450 queen:450:.8:-60
The girl climbed to the top. She turned left. She turned right. Sniff, sniff!
@ night inside queen:300 pizza:600
In the middle of the night she climbed down, down, down. She found the pizza. She ate it all.
@ inside old:300 queen:600
"Did you sleep well?" asked the queen. "No," said the princess. "But I ate very well."
@ inside old:300 queen:600 pizza:450
"A real princess!" said the queen. "Clever and hungry! Let's have breakfast." There was more pizza.
= Extra cheese, please.
# The Frog Who Said No | teal | sea frog:450:2
@ sea frog:300 queen:600
A princess found a frog. "I know this story," she said. "I kiss you, and you are a prince!"
@ sea frog#:450
"No, thank you," said the frog. "I like flies. I like mud. I like being green."
@ sea queen:300 frog:600
"But you can have a castle!" said the princess. "Has it got a pond?" asked the frog. It hadn't.
@ sea queen(:300 frog:600
The princess sat down. "To tell the truth, I don't want a prince," she said. "I want to jump in puddles."
@ sea queen:300 frog:600
"I can help you with that," said the frog. "Kiss me on the nose." So she did. Pop!
@ sea frog:300 frog:600:1:0:pink
And now there are two frogs in the pond. One of them has a very small crown.
= They jumped happily ever after.
# Goldilocks Says Sorry | sand | inside bear:250:1.4 bear:450:1.1 bear:640:.8
@ forest land house:560 girl:250:1:0:gold
Goldilocks ate the bears' breakfast. She broke a chair. She slept in a bed. You know that part.
@ inside bear!:300 bear!:500 bear!:680:.7
The three bears came home. Goldilocks jumped out of the window and ran away. You know that part too.
@ night inside girl(:450:1:0:gold
But that night she couldn't sleep. "I broke the small one's chair," she thought. "It was his favourite."
@ hills land girl:300:1:0:gold stool:600
The next day she made a chair. One leg was too long. One leg was too short. It took her all week.
@ forest land girl:300:1:0:gold bear:600:.7
She knocked this time. "I'm sorry," she said. Small Bear sat on the chair. It went left, and then right.
@ inside bear:200 girl:420:1:0:gold bear:620:.7
"It rocks!" he said. "It's JUST RIGHT!" "Would you like some porridge?" said Mother Bear.
= Always knock first.
# Red Riding Hood Runs | mars | forest land girl:300:1.6 wolf:640:1.4
@ forest land girl:450 bag:620:.6
Red Riding Hood was the fastest girl in the village. Every Sunday she ran to her grandmother's house.
@ forest land girl:300 wolf:600
"Good morning," said a wolf. "Where are you going?" "To Grandma's," said Red. "Bye!" And she was gone.
@ forest land wolf!:450
The wolf ran. He knew a short way. He ran and ran until his face was red too.
@ inside gran:300 wolf(:600
He fell in at Grandma's door. "I am... going to... eat you," he said. "Sit down first," said Grandma.
@ inside gran:300 girl:560
Red was already there. She was eating cake. "You start too fast," she told the wolf. "Go slowly, then faster."
@ road hills gran:250 girl:450 wolf:660
Now they run together, every Sunday. The wolf came third in the village race. He cried a little.
= Ready, steady, go!
# The Giant's Bad Tooth | dusk | hills land man(:330:1.5 tooth:690:1.4
@ day hills land plant:300 boy:560
Jack climbed a very tall plant. At the top there was a castle, and in the castle there was a giant.
@ inside man(:560:1.3 boy:200:.6
"FEE, FI, FO, FUM!" said the giant. "OW, OW, OW, MY POOR OLD GUM!"
@ inside boy:250:.8 man(:600:1.2
"Have you got a bad tooth?" asked Jack. "Do you brush your teeth?" "What is brush?" said the giant.
@ inside broom:300 man!:600:1.2
Jack found a broom. He used a whole bag of salt. He brushed that giant's teeth for three hours.
@ inside tooth:300:1.2 boy:560:.8
Then he tied a string to the bad tooth, and to the door. "Now close the door," said Jack. BANG!
@ hills land man:300:1.2 boy:560:.7 hen:740
"It doesn't hurt!" said the giant. "Take my hen. Take my gold!" "Just brush twice a day," said Jack.
= Fee, fi, fo, clean!
# Cinderella's Big Feet | night | stars shoe:560:2 queen:230:1.3 land
@ inside girl:300 broom:560
Cinderella had very big feet. "You can't go to the ball," said her sisters. "There are no shoes for you."
@ night stars land wizard:300 girl:600
A wizard came. He made a dress and a car from a pumpkin. "But I have no big shoes," he said.
@ night inside girl:300 ruler:600
So she went in her old red boots. She danced and danced. Nobody else could jump so high.
@ night inside clock:600:.8 girl!:300
At twelve o'clock she ran home. One boot stayed on the stairs.
@ day road ruler:300 shoe:560:1.4
The prince tried the boot on every foot in the town. "Too big! Too big!" said everyone.
@ day road girl:300 ruler:600 shoe:760
"That's mine," said Cinderella. "Good," said the prince. "Can you teach me that dance? And where can I buy boots like these?"
= Dance in your own shoes.
# The Dragon and the Library | room | inside shelves dragon:450:1.3
@ hills land dragon:560 castle:250:.7
A dragon took a princess. That is what dragons do. "Now you must wait for a prince," said the dragon.
@ inside dragon:600:.7 queen:250
"How long?" asked the princess. "About a year," said the dragon. "They are slow." "Have you got any books?"
@ inside dragon!:450:.9
"What is books?" said the dragon. The princess was shocked. She wrote a list. The dragon flew to the town.
@ inside shelves queen:250 dragon:600:.7
She read to him every night. He liked the scary ones. He cried at the sad ones and put out the fire.
@ hills land knight:300 dragon:600:.8
A prince came with a sword. "I am here to save you!" "SHHHH!" said the dragon and the princess together.
@ inside shelves queen:200 dragon:480:.6 knight:760
"It's the last chapter," said the dragon. "Sit down." So the prince took off his hat, and he listened.
= What happens next?
# The Boy Who Cried Woof | day | hills land boy:300:1.4 sheep:640:1.5
@ hills land boy:300 sheep:500 sheep:700
A boy looked after the sheep. It was very boring. So he shouted, "WOLF! WOLF!"
@ hills land man!:300 woman!:500 boy:740
Everybody ran up the hill. There was no wolf. The boy laughed. "Not funny," they said.
@ hills land boy!:300 wolf:640
The next day a wolf really came. "WOLF!" shouted the boy. Nobody came. They were tired of him.
@ hills land wolf:300 boy(:600
"They don't believe you?" asked the wolf. "No," said the boy. "They don't believe me either," said the wolf.
@ hills land wolf(:300 boy:600
"I tell them I only want to play. But they all shout 'WOLF!' and they run." They sat down together.
@ hills land wolf:300 boy:500 sheep:700
"We could tell the truth for a week," said the boy, "and see what happens." It took a month. But it worked.
= True story.
# The Mirror on the Wall | ice | inside mirror:450:1.6 queen:200:1.2
@ inside queen:300 mirror:600
"Mirror, mirror on the wall, who is the most beautiful of all?" "Good morning," said the mirror. "You first."
@ inside queen#:300 mirror:600
"Me first WHAT?" said the queen. "You could say good morning first," said the mirror. "It's polite."
@ inside queen:300 mirror:600
"Good morning," said the queen. "Now, who is the most beautiful?" "Today? The baker," said the mirror.
@ inside queen!:300 mirror:600
"The BAKER?" "He gave bread to a hungry cat this morning. You should see his face when he smiles."
@ road city queen:300 cat:560 chef:720
The queen went to look. The mirror was right. She helped the baker all day. She got flour in her hair.
@ inside queen:300 mirror:600 wig:300:.7:-205:white
"Mirror, mirror..." she said that night. "Oh!" said the mirror. "Look at YOU!"
= Good night, mirror.
`.replace('# The Three Little Wolves?', '# The Wolf with a Cold')),
];
