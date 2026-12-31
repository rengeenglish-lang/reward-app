/** A2: Diary of a Disaster, Detective Duru, Turbo Gran (comics), Awful Little Tales. */
import { series } from './levels.js';
const L = { level: 'A2', age: '6–8' };

export const lv2a = [
...series({ ...L, id: 'diary', name: 'Diary of a Disaster' }, `
# My Terrible Haircut | room | inside boy!:300:1.5 mirror:640:1.3
@ inside boy:300 mirror:600
MONDAY. Dear Diary, my name is Ozzy and tomorrow is the school photo. My dad says he can cut hair. He has never cut hair.
@ inside man:300 boy!:560
He watched a video. It was four minutes long. After two minutes he said, "I've got it," and turned it off.
@ inside boy(:300 mirror:600
There is now a road on my head. It starts behind my left ear and it goes nowhere.
@ inside boy:450:1.1 hat:450:.6:-205
TUESDAY. I wore a hat. The photographer said, "No hats, please." I said I was allergic to photos. He said, "Your hair is allergic to scissors."
@ corridor boy:250 boy:450 boy:650
WEDNESDAY. Something strange happened. Two boys in Year Six have got a road on their heads too. They paid for it.
@ inside man:300 boy:600
THURSDAY. There are nine boys in our kitchen, and Dad is charging money. He says he is an artist. I am staying in my room until I am thirty.
= Next customer, please!
# The Hamster Report | sand | inside mouse:450:2:0:orange
@ inside mouse:560:1:0:orange boy:250
FRIDAY. It is my turn to look after Mr Biscuit, the class hamster. My teacher gave me three pages of rules. I read the first one.
@ inside boy!:300 box:600
SATURDAY. Mr Biscuit is not in his cage. This is not my fault. Rule 14 says, "Shut the door." It should be Rule 1.
@ inside boy:250 mouse:560:.7:0:orange cake:700:.7
SATURDAY NIGHT. I have found him! He was in the cake. I mean really in it. He has made two bedrooms.
@ inside woman!:300 boy:600
SUNDAY. It was Mum's birthday cake. Fourteen people came to eat it. I had to tell them all why it was moving.
@ corridor boy:300 mouse:600:1.4:0:orange
MONDAY. Mr Biscuit went back to school. He is much bigger than he was on Friday. "What did you feed him?" asked my teacher.
@ inside boy(:450
"He read the rules," I said. She has crossed my name off the list. I have never been so happy.
= Rule 1: shut the door.
# I Am Not a Tree | wood | crowd land tree:600:.9 boy:260:1.3
@ inside board:560:.8 boy:250
MONDAY. We are doing a play. I wanted to be the king. I am a tree. I am Tree Number Three.
@ inside boy:300 paper:600
TUESDAY. Trees don't speak. I asked if my tree could say one word. My teacher said, "What word?" I said, "Help."
@ inside woman:300 boy:600:1:0:brown
WEDNESDAY. Mum made my costume from the bathroom curtain. It has ducks on it. I'm the only tree with ducks.
@ inside crowd ruler!:300 boy:600:1:0:brown
FRIDAY. It was the big night. The king walked on, opened his mouth and forgot everything. It was quiet for a very long time.
@ inside crowd boy:450:1.1:0:brown
I knew his words. I've been standing next to him for a month. So Tree Number Three said them all. In a king's voice.
@ inside crowd boy:300:1:0:brown ruler:600
Everybody stood up and clapped. The newspaper wrote, "Best talking tree in years." I'm going to frame it. I'm not giving the curtain back.
= Help!
# The Worst Holiday Ever | day | rain sea tent:300:1.3 boy(:660:1.4
@ rain road car:560 boy:200
DAY 1. We're going camping. Dad says that it never rains in July. It's raining. Dad says that it will stop.
@ rain hills land tent:560 man(:250
DAY 2. Dad put up the tent. It took five hours. There were three pieces left. "Extra ones," said Dad. The tent fell down at midnight.
@ inside puddle:450:1.6 boy:300 fish:640:.6
DAY 3. There is a river in my sleeping bag. I met a fish. I've called him Kevin.
@ rain hills land cow:560 boy!:250
DAY 4. A cow ate our map, our bread and one of Dad's shoes. She looked sorry about the shoe.
@ rain inside boy:200 man:400 woman:620
DAY 5. We sat in the car all day. We ate cold beans and sang every song we know. Mum laughed until she cried.
@ dusk sun:640 hills land boy:300 man:460 woman:620
DAY 6. We're home. It's sunny, of course. My teacher asked us to write about our best holiday. This is weird, but I think that was it.
= Same time next year?
# How to Get a Dog in Seven Days | rose | inside dog:300:1.6 boy:660:1.3
@ inside boy:300 woman:600
SUNDAY. I want a dog. Mum said no. Dad said, "Ask your mum." So I have a plan, and it has seven days.
@ inside boy:300 paper:600
MONDAY. I wrote a list called "100 Reasons Why We Need a Dog". I stopped at nine. Four of them were "Please".
@ inside boy:450 shoe:680
TUESDAY. I showed them what a dog can do. I brought Dad his shoes in my mouth. Never do this. Never.
@ road boy:300 hat:560
WEDNESDAY. I took a hat for a walk on a string, twice, in the rain. The neighbours waved. They looked worried.
@ inside boy:300 dog:600
FRIDAY. Mum came home late. There was something in her coat. It was small and brown, and one ear was missing. "He was behind the shop," she said.
@ inside boy:250 dog:460 woman:680
SATURDAY. His name is Reason. So when people ask why we've got a dog, we can say, "This is the Reason."
= Good boy, Reason.
# The Science Project | mars | inside volcano:450:1.1 boy!:760:1
@ inside boy:300 volcano:600:.6
MONDAY. I'm making a volcano for the science fair. Everybody makes a volcano. Mine will be the best because it will be the biggest.
@ inside boy:300 bottle:500 bottle:600 bottle:700
WEDNESDAY. The book said two spoons of baking powder. I used two bags. The book was written by scared people.
@ inside board:560:.8 boy:250
FRIDAY. Lily has made a potato battery. It turns on a very small light. I told her, "That's nice." I was being kind.
@ inside volcano:450 
Then the head teacher came to my table. "And what does this one do?" he asked. I'm glad that he asked. I'm not glad that he was so close.
@ inside slime:300:1:0:red slime:600:1.2:0:red man!:450
It went up. It went on the ceiling, the lights and forty-one parents. The head teacher was red from his hat to his shoes.
@ inside dark orb:600:.4 girl:500:1:0:gold boy:250
All the lights went off. It was very dark. There was only one small light in the whole room. It was on a potato. Lily won.
= I love potatoes.
# Swimming Lessons | deep | rays bubbles boy!:450:1.8
@ day inside boy(:300 bag:600
TUESDAY. We have swimming today. I can't swim. Everybody else can. I've got a very good plan. I'll be ill.
@ inside boy(:300 woman:600
Mum looked at my tongue. She looked at the red pen in my hand. "Those are very square spots," she said. I went to school.
@ day sea man:300 boy(:600
The teacher is called Mr Stone. "Who can't swim?" he said. Nobody moved. I looked at the ceiling. It's a very nice ceiling.
@ day sea girl:300:1:0:gold boy:560
Then Lily put her hand up. LILY! She's good at everything! "I can't swim," she said, and she wasn't even red.
@ day sea boy:450 girl:250:1:0:gold
So I put up my hand. Then Omar did. Then six more people. In the end there were nine of us in the baby pool, with armbands like ducks.
@ day sea boy:450
JUNE. I swam from one side to the other. It was twelve metres, and I drank three of them. It was the best day of my life.
= Quack.
# My Sister the Genius | teal | inside girl:300:1.4:0:gold boy#:640:1.4
@ inside girl:300:1:0:gold trophy:600
My sister Elif is two years older than me. She has eleven cups for maths. She has a cup for being kind. Who gives you a cup for THAT?
@ inside boy(:300 paper:600
Today I got five out of twenty in maths. My teacher wrote, "Are you really Elif's brother?" I also ask myself this.
@ inside boy:450 trophy:640:.7
I looked at the shelf with all her cups. Then I looked at my shelf. I've got a stone that looks like a potato.
@ night inside girl(:560:1:0:gold boy:250
That night I heard a noise in her room. She was crying. "I got nineteen," she said. "NINETEEN out of twenty. What will everybody say?"
@ night inside girl:560:1:0:gold boy:300
"I got five," I said, "and I've already forgotten it." She looked at me. "How do you do that?" she asked. She really wanted to know.
@ inside girl:560:1:0:gold boy:300
So now she teaches me maths, and I teach her how to get things wrong. She's very bad at it. But she's trying hard.
= Nineteen is great.
# The Lift | dim | corridor boy!:300:1.4 old:620:1.4
@ corridor old:600 boy:300
We live on the ninth floor. Today I got into the lift with Mrs Grump from number 34. She hates noise. She hates balls. She hates me.
@ corridor dark boy!:300 old:600
Between the fifth floor and the sixth floor, the lift stopped. The light went out. "Oh, wonderful," said Mrs Grump.
@ corridor dark boy:300 old:600
We waited for ten minutes. We looked at the numbers. "I have half a sandwich," I said. "It's cheese." "What kind?" said Mrs Grump.
@ corridor dark boy:300 old:600
She told me that she was a singer once. She sang in Paris. She sang for a king! "I don't believe you," I said. So she sang.
@ corridor notes:450 boy:250 old:620
Her voice went up and down inside the walls. People came out on every floor to listen. When the lift moved again, nobody pressed the button.
@ corridor boy:300 old:600
She still hates my ball. But she says, "Good morning, Cheese," and I say, "Good morning, Paris." The neighbours don't understand it at all.
= Going up!
# The Last Page | dusk | sun:640 hills land boy:450:1.6
@ inside boy:300 book:600
Dear Diary, there is only one page left in this book. I looked back at the first page. My handwriting was awful. It's still awful.
@ inside boy:250 mouse:460:.7:0:orange volcano:660:.4
This year I got a road on my head. I lost a hamster and found him in a cake. I painted a head teacher red.
@ inside boy:300 dog:600
I got a dog called Reason. I learned to swim twelve metres. I became the best talking tree in the city.
@ inside boy:300 girl:600:1:0:gold
Elif read my diary. I was very angry. Then I saw what she wrote at the bottom of page 40. "This made me laugh on a bad day."
@ dusk hills land boy:450
I used to think that only disasters happened to me. But they aren't disasters when you write them down. They're stories.
@ inside boy:300 gift:600
Mum gave me a new book today, with two hundred empty pages. I wonder what's going to go wrong next. I can't wait.
= To be continued. Sorry, everybody.
`),
...series({ ...L, id: 'duru', name: 'Detective Duru' }, `
# The Missing Sandwich | sand | inside girl:300:1.4:0:teal lens:640:1.4
@ inside girl:300:1:0:teal boy(:600
Detective Duru is nine years old. She has a notebook, a magnifying glass and a very good nose. "My sandwich has gone!" said Kaan.
@ inside girl:300:1:0:teal desk:600
"What kind of sandwich?" asked Duru. "Cheese and tomato," said Kaan. There were three people in the room at lunch: Ali, Zoe and Mr Park.
@ inside boy:300:1:0:green girl:560:1:0:teal
"I don't eat cheese," said Ali. "It makes me ill." Duru looked at his hands. They were clean and dry. She wrote it down.
@ inside girl:300:1:0:pink girl:560:1:0:teal
"I had soup," said Zoe. There was a small red spot on her shirt. "It was tomato soup," she said quickly. Duru smelled it. It WAS soup.
@ inside man:300 girl:560:1:0:teal
"I was reading by the window," said Mr Park. "It was open. It's hot." Duru looked at the window. There were crumbs on it, and one white feather.
@ hills land gull:450 girl:250:1:0:teal bread box:640:.5
Outside, a fat seagull was sitting on the wall. It had tomato on its face. "Case closed," said Duru. "Next time, close the window too."
= Squawk!
# The Ghost in Room 9 | night | corridor ghost:560:1.2 girl:270:1.3:0:teal
@ corridor girl:300:1:0:teal boy!:560
"There's a ghost in Room 9," said Kaan. "Every day at four o'clock somebody plays the piano. But the door is locked, and the room is empty!"
@ corridor door:560 girl:300:1:0:teal
Duru stood outside the door at four o'clock. Plink. Plonk. Plink, plink. "It plays very badly," she said. "Ghosts have a lot of time to practise."
@ inside girl:300:1:0:teal key:600
She asked the caretaker for the key. Inside, there was dust on the floor. Nobody had walked on it. There was dust on the chair too.
@ inside piano:560 girl:250:1:0:teal
But there was no dust on the piano keys. Duru put some flour on them. "Now we wait until tomorrow," she said.
@ inside piano:560 girl:250:1:0:teal lens:420:.6
The next day there were small marks in the flour. They were very small. There were four toes on each foot. "Ghosts don't have toes," said Duru.
@ inside mouse:450:1.2 piano:640:.8 girl:200:1:0:teal
Behind the piano there was a hole, and a family of mice. Every day at four they went out for dinner. The keys were the stairs.
= Plink, plonk, squeak.
# The Wrong Umbrella | storm | rain city umbrella:300:1.2:0:red umbrella:620:1.2:0:red
@ rain road girl:300:1:0:teal woman:600
Miss Lane, the librarian, was upset. "Somebody took my red umbrella," she said, "and left this one. It looks the same, but it isn't mine."
@ inside umbrella:560 girl:250:1:0:teal
Duru opened the umbrella. A bus ticket fell out. It was for the number 12 bus. It smelled of fish and a little of paint.
@ road city bus:560 girl:200:1:0:teal
The number 12 goes to the harbour. Duru and Miss Lane got on. "Who buys fish, and paints, and has a red umbrella?" said Duru.
@ sea boat:640 old:300 girl:480:1:0:teal
At the harbour an old man was painting a picture of a boat. There was a red umbrella next to him, and a cat with a fish.
@ sea old:300 woman:560
"Oh dear!" he said. "This one is yours? I thought that it was very clean." Miss Lane looked at the picture. "It's beautiful," she said.
@ rain city old:380 woman:500 umbrella:440:1.1:0:red
On Saturday it rained again. Duru saw them in the street. There were two people and only one umbrella. She didn't write that down.
= Case closed. Umbrella open.
# The Secret Code | dim | inside paper:560:1.5 girl:250:1.3:0:teal
@ inside girl:300:1:0:teal paper:600
On Monday there was a piece of paper on Duru's desk. It said: IBQQZ CJSUIEBZ. "Is it Polish?" asked Kaan. "It's a code," said Duru.
@ inside girl:300:1:0:teal board:600:.8
"Codes have patterns. Look, there's a letter two times: QQ. Which English words have a double letter?" "Apple. Balloon. Egg," said Kaan.
@ inside girl:450:1:0:teal
Duru tried moving every letter two places. She got nonsense. She moved them three places. She got different nonsense.
@ inside girl!:300:1:0:teal star:600
Then she moved each letter ONE place back. I became H. B became A. Q became P. She stopped, and she smiled a very small smile.
@ inside boy:300 girl:560:1:0:teal
"What does it say?" asked Kaan. "It says something about today," said Duru. "Who knows what day it is?" Kaan looked at the ceiling. He was very red.
@ inside boy:200 cake:450 girl:700:1:0:teal
The door opened. There was a cake. "You are a terrible liar," Duru told Kaan. "And you're a very good friend." Can YOU read the code now?
= UIF FOE
# The Boy Who Was in Two Places | rose | inside boy:300:1.4 boy:620:1.4
@ inside woman#:300 boy(:600
Someone broke the window of the cake shop with a football. "It was HIM," said Mrs Rose. "I saw his face!" She pointed at Tom Hill.
@ inside boy(:300 girl:560:1:0:teal
"But I was at the swimming pool," said Tom. Ten people saw him there. The pool clock said three. The shop clock said three, too.
@ inside girl:450:1:0:teal
"Nobody can be in two places," said Kaan. "That's true," said Duru. "So there are two boys, or one of the clocks is wrong."
@ inside clock:300:.8 clock:600:.8
She checked the clocks. They were both right. Then she asked Mrs Rose: "Which foot did he kick with?" "The left one," said Mrs Rose.
@ hills land boy:300 ball:480 girl:680:1:0:teal
Duru gave Tom a ball. He kicked it with his right foot. "Tom," she said, "you never told us that you have a brother." Tom looked at his shoes.
@ inside boy(:250 boy(:450 woman:700
Tim Hill came to the shop that evening. "I'm sorry," he said. He had the same face, but different feet. The twins cleaned the shop for a month.
= Two of everything.
# The Cat Who Had Five Names | wood | hills land cat:450:2 house:740:.6
@ road girl:300:1:0:teal old(:600
"Have you seen my cat?" asked Mr Bell. "He's called Shadow. He comes home every evening at six, and then he goes out again. Where does he go?"
@ road cat:560 girl:250:1:0:teal
Duru followed the cat. At seven he went to number 8. "Hello, Tiger!" said a woman, and she gave him some fish.
@ road house:300:.7 cat:560
At eight he went to number 15. "Hello, Pasha!" said two children. At nine he was "Mr Socks" at number 20. He got chicken there.
@ road night stars cat:450:1.2
At ten he was "Baby" at number 31. A very big man with tattoos kissed him on the nose. The cat got ice cream.
@ inside girl:300:1:0:teal paper:600
Duru made a list. The cat had five names, five beds and five dinners. "He isn't lost," she said. "He's very, very organised."
@ hills land old:200 woman:380 boy:540 man:720 cat:460:.8
She invited them all to tea. They live in one street, but they had never met. Now they have dinner together on Fridays. It was the cat's idea.
= Hello, Shadow Tiger Pasha.
# The Snowman Thief | ice | snow hills land snowman:600:1.4 girl:270:1.2:0:teal
@ snow hills land boy(:300 hat:600
"Somebody stole our snowman!" said Kaan. There was only a hat, a scarf and a carrot on the ground. "He was as big as me!"
@ snow hills land girl:300:1:0:teal lens:560:.8
"Did it get warm last night?" asked Duru. "No. It was freezing." So he hadn't melted. Duru looked at the snow. There were long, thin lines in it.
@ snow hills land sledge:560 girl:250:1:0:teal
"A sledge," she said. "Somebody put him on a sledge. And look, there are small footprints next to it." They followed the lines.
@ snow road house:560 girl:200:1:0:teal boy:350
The lines went down the hill, over the bridge, and stopped at the children's hospital. The snowman was standing in the garden.
@ snow hills land snowman:300 window:600
He was looking in at a window on the ground floor. Inside, there was a girl in bed. She was waving at him.
@ inside girl:300:1:0:teal boy:480 boy:660:.8
"I'm her brother," said a small boy. "She can't go out. She has never made one." Kaan was quiet for a minute. "He needs his hat," he said.
= And a carrot.
# Who Wrote This? | teal | inside shelves book:560:1.6 girl:240:1.3:0:teal
@ inside shelves girl:300:1:0:teal book:600
Somebody was writing in the library books. On the last page of every sad story there was a new ending, in green pen. A happy one.
@ inside woman#:300 book:600
"It's terrible," said Miss Lane. Then she read one. She read it again. "Well," she said, "it's terrible that they're so good."
@ inside girl:300:1:0:teal pen:600:1:0:green
Duru looked at the words. The letters leaned to the left. "The person writes with their left hand," she said, "and they're not very tall."
@ inside shelves girl:300:1:0:teal
How did she know? All the books came from the two lowest shelves. Nobody had touched the high ones. Those endings were still very sad.
@ inside shelves girl:300:1:0:teal mop broom:560 boy:700:.8
On Friday at six she waited. The cleaner came in with her son. He was seven. He had a green pen behind his left ear.
@ inside shelves boy:300:.8 woman:560
"I only want the dog to be alive," he said. Miss Lane didn't shout. She gave him an empty book. It's on the shelf now. It has a waiting list.
= The dog is fine.
# The Midnight Baker | dusk | stars moon:680 city road house:450:1.2
@ road woman:300 cake:600:.7
Every morning there was warm bread at every door in Lemon Street. Nobody knew who made it. "I'm not complaining," said Mrs Rose. "But WHO?"
@ road girl:300:1:0:teal bag:560
"It started in January," said Duru. "What else started in January?" She read her notebook. A new family at number 40. A new bus. A lot of snow.
@ night stars road girl:300:1:0:teal cup:480
She stayed awake with a cup of hot chocolate. At four in the morning, one kitchen light went on. It was number 40.
@ night road chef:560 girl:250:1:0:teal
A tall man came out with a basket. He put the bread down very quietly. "In my country I was a baker," he told her. "Here I drive a bus."
@ night road chef:300 girl:560:1:0:teal
"Why don't you tell people?" asked Duru. "I can't speak well yet," he said. "I wanted to say hello. This is how I say it."
@ dawn road chef:300 woman:560 girl:720:1:0:teal
That was in March. In June Mrs Rose gave him half of her shop. There's a new sign on the window. It says HELLO in nine languages.
= Hello! Merhaba! Salaam!
# Duru's Hardest Case | dusk | inside girl:450:1.6:0:teal
@ inside girl(:450:1:0:teal
There was one case that Duru couldn't close. It was in the back of her notebook. It said: "Why did Grandma stop talking to Aunt Sevgi?"
@ inside old:300 girl:560:1:0:teal
"It was a long time ago," said Grandma. "What was it about?" asked Duru. Grandma opened her mouth. Then she closed it again.
@ inside woman:300 girl:560:1:0:teal
Duru took the train to Aunt Sevgi's. "It was about a ring," said her aunt. "Our mother's ring. She said I took it. I said SHE took it."
@ inside chest:560 girl:250:1:0:teal
"What did your mother do with it when she cooked?" asked Duru. Aunt Sevgi thought. "She put it in the... oh," she said.
@ inside pot:560 girl:250:1:0:teal
The old flour box was in Grandma's kitchen. Nobody used it now. It was full of buttons, and at the bottom there was a small gold ring.
@ inside old:300 woman:560
They sat at the table for a very long time, and first they cried, and then they shouted, and then they laughed. Duru closed her notebook.
= Case closed, after 31 years.
`.replace('bread box', 'box').replace('mop broom', 'broom').replace('# The Boy Who Was in Two Places', '# The Boy in Two Places')),
...series({ ...L, id: 'supergran', name: 'Turbo Gran', comic: 1 }, `
# Turbo Gran Begins | sand | city gran:450:1.7
@ inside old:300 boy:600
* My gran is 74. She likes tea, cats and crosswords.
boy> What's this tin, Gran?
@ inside old:300 flask:600
old> Old biscuits. From 1962.
@ inside old:450
!450 CRUNCH
---
@ inside boy!:300 old!:600
boy> Gran! You're FLYING!
@ inside gran:450:1.1:-40
gran> Well. That's new.
@ inside boy:450
boy> You need a costume!
---
@ road city villain:600 woman!:300
woman> Help! He's got my bag!
@ road city gran:300 villain!:640
gran> Young man! Put that DOWN!
@ road city 
!450 WHACK!
---
@ road city villain(:600 gran:300
villain> You hit me with a HANDBAG!
gran> And I'll do it again. Say sorry.
@ inside boy:300 old:600
boy> Gran, you're a superhero!
old> I'm a superhero who needs a sit down.
= Tea first. Then justice.
# The Knitting Trap | plum | city gran:300:1.4 robot#:640:1.4:0:black
@ road city robot#:560:1.3:0:black
* A giant robot is walking to the bank.
robot> I WILL TAKE ALL THE MONEY.
@ inside old:450
old> Oh, bother. I've just sat down.
@ inside old:300 bag:600
old> I'll need the big wool.
---
@ city clouds gran:300:1:-80
!600 ZOOM!
@ city road gran:250 robot:640:1.1:0:black
gran> Are you cold, dear?
robot> ROBOTS ARE NOT COLD.
---
@ city road gran:300
!560 KNIT KNIT
@ city road robot!:450:1.2:0:black
robot> WHAT IS THIS?
@ city road gran:450
gran> It's a jumper. Arms up!
---
@ city road robot(:560:1.1:0:pink gran:250
robot> I CAN'T MOVE MY ARMS.
gran> It's a bit small. You'll grow.
@ city road robot:560:1.1:0:pink boy:250
robot> ...IT IS VERY SOFT.
boy> She got him.
= Knit one, catch one.
# Doctor Nap | dim | stars city villain:300:1.4 clock:640:1
@ inside villain:300 clock:600:.8
villain> I am Doctor Nap! My machine will make the whole city sleep!
@ inside villain:450
!450 CLICK!
@ road city man(:300 woman(:600
* Everybody falls asleep.
---
@ inside boy(:450
boy> Gran... I'm so... zzz...
@ inside old:300 boy(:600
old> Hm. I don't feel anything.
@ inside old:450
old> I haven't slept well since 1985.
---
@ inside gran:250 villain!:600
villain> Why are you AWAKE?
gran> I get up at four every day, dear.
@ inside gran:300 clock:600:.8
!450 UNPLUG
---
@ inside villain(:300 gran:600
villain> I only wanted some quiet. My neighbours are so loud!
gran> Did you try saying please?
@ inside villain:450 bed:450:1
* He sleeps until Thursday.
= Good night, Doctor.
# The Cat Burglar | night | stars moon:650 city cat:450:2
@ night stars city shade:560
* Every night somebody steals gold from the rich houses.
@ night inside old:300 boy:600
boy> The police say it's a cat burglar.
old> What kind of cat?
@ night inside boy(:450
boy> Gran, that's not what it means.
---
@ night stars city gran:300
gran> I've got tuna.
@ night stars city shade:600 gran:250
shade> You'll never catch me!
@ night stars city cat!:450:1.3
* The mask falls off. It's... a cat.
---
@ night stars city cat:600:1.2 gran:250
gran> I TOLD you.
@ night inside orb:600 cat:300:1.2
* The cat has a room full of gold.
@ night inside cat(:450
cat> It's shiny. And warm.
---
@ night inside gran:300 cat:600:1.2
gran> What you need is a sunny window, my love.
@ day inside sunlit:300 cat:300 old:620
* The gold went back. The cat stayed.
old> His name is Bail.
= Purr.
# Gran versus the Internet | rose | inside laptop:600:1.6 old:260:1.4
@ inside old:300 laptop:600
old> What does this button do?
@ inside boy!:450
boy> Not that one, Gran!
@ inside laptop:450
!450 ZAP!
---
@ grid gran!:450:1.2
* Turbo Gran is INSIDE the internet.
gran> It needs a good clean in here.
@ grid cat:300 cat:500 cat:700
gran> So many cats!
@ grid monster#:450
monster> I AM A TROLL!
---
@ grid monster#:600 gran:250
monster> YOUR HAIR IS UGLY! YOUR BAG IS UGLY!
@ grid gran:300 monster:600
gran> Has nobody been nice to you today?
@ grid monster(:450
monster> ...No.
---
@ grid gran:300 monster:600
gran> Then write something kind, and see what comes back.
@ inside boy:300 old:600
boy> Gran! You're home! What did you do?
old> I made a friend, and I ordered a sofa.
= 1 like. From Gran.
# The Bank Queue | teal | inside old:250:1.3 man:450:1.2 woman:660:1.2
@ inside old:250 man:450 woman:650
* Gran has waited at the bank for forty minutes.
@ inside villain:560 man!:300
villain> Everybody down! This is a robbery!
@ inside old#:450
old> Excuse me. There's a QUEUE.
---
@ inside villain!:300 old#:600
villain> But I'm a robber!
old> I don't care if you're the king. The end is over there.
@ inside man:300 woman:560
man> She's right, you know.
woman> I've been here since nine!
---
@ inside villain(:640 old:250 man:450
* So he waits.
@ inside villain(:450
villain> How long is it usually?
@ inside old:450
old> Sweet? They're mint.
---
@ inside villain:300 old:600
villain> My mum made me wait, too. I miss my mum.
old> When did you last ring her?
@ inside phone:600 villain(:300
villain> Hello, Mum? It's me. ...No, I'm not eating enough.
= Next, please!
# Gran Loses Her Glasses | wood | hills land gran!:450:1.7
@ inside old!:300 boy:600
old> Where are my glasses?
boy> Gran, there's a dragon in the park!
@ hills land gran:450
gran> No time! I'll go without them.
@ hills land dragon:560:.8
!300 ROAR!
---
@ hills land dragon:560:.8 gran:200
gran> Hello, big dog! Who's a good boy?
@ hills land boy!:450
boy> GRAN, NO!
@ hills land gran:300 ball:600
gran> Fetch!
---
@ hills land dragon:500:.9
* The dragon stops. Nobody has ever thrown him a ball.
@ hills land dragon:560:.8 ball:250
!450 THUMP THUMP
---
@ hills land gran:200 dragon:560:.8
gran> Sit! Good boy! What a lot of teeth you've got.
@ inside boy:300 old:600
boy> Your glasses were on your head.
old> Oh! So what kind of dog was it?
= Woof. (Roar.)
# Little Gran | rose | hills land gran:450:.8 flower:250:1.6 mouse:680
@ inside villain:300 flask:600
villain> My shrinking juice! One drop, and Turbo Gran will be tiny!
@ inside old:300 cup:560
old> This tea tastes odd.
@ inside gran!:450:.4
!450 POP!
---
@ inside gran:300:.4 cup:560:1.4
gran> Well, that's a big cup of tea.
@ inside mouse:560 gran:300:.5
mouse> You're Turbo Gran! I'm a fan!
@ inside mouse:450
mouse> Do you need a lift?
---
@ inside villain:560 mouse:250:.5 gran:250:.3:-60
* They ride across the city.
@ inside villain!:450
villain> Something is in my trousers!
@ inside villain!:450
!450 AAARGH!
---
@ inside villain(:560 gran:250:.4
villain> OK! OK! Here's the big juice!
@ inside gran:300 mouse:600 cheese pizza:450:.5
gran> Small people can do a lot, you know.
mouse> We do it every day.
= Squeak!
# The Old Enemy | storm | rain city gran:280:1.4 villain:640:1.4
@ inside old:300 letter:600
old> A letter. "Meet me on the roof at midnight. Your old enemy."
@ inside boy!:450
boy> You have an OLD ENEMY?
@ inside old:450
old> We were at school together.
---
@ storm rain city villain:600
villain> So. Margaret. We meet again.
@ storm rain city gran:300
gran> Hello, Norman. You've got thin.
@ storm rain city villain#:450
villain> You broke my pencil. In 1959.
---
@ storm rain city gran:300 villain:640
gran> Norman, I've got something for you.
@ storm rain city pen:450:1:0:gold
* It's a pencil. She has kept it for sixty years.
---
@ storm city villain(:300 gran:640
villain> You... you kept it?
gran> I'm sorry, Norman. I should have said it on that day.
@ inside villain:300 old:600 cup:450
* They play cards on Wednesdays now. They both cheat.
= Best enemies.
# Gran's Day Off | day | sun:660 sea old:300:1.4 umbrella:560:1.2
@ sea sun:640 old:300 boy:500
old> No capes today. I'm on holiday.
@ sea man!:450
man> Help! A shark!
@ sea old:450
old> Somebody else can go.
---
@ sea boy:450
boy> There's nobody else, Gran.
@ sea old:300 boy:560
old> There's you.
@ sea boy!:450
boy> I can't fly!
---
@ sea old:300 boy:560
old> Neither could I, until I had to help somebody. What do you know about sharks?
@ sea boy:450
boy> They hate noise!
@ sea boy:450 pot:640
!450 BANG BANG!
---
@ sea waves shark:560:.8
* The shark swims away.
@ sea boy:300 old:600
boy> I DID IT! With a cooking pot!
old> That's my boy. Now, who wants an ice cream?
= Turbo Grandson.
`.replace('cheese pizza', 'pizza').replace('| plum |', '| rose |')),
...series({ ...L, id: 'awful', name: 'Awful Little Tales' }, `
# Mr Grabble's Sweets | mars | inside man:300:1.4:0:black bottle:640:1.2:0:gold
@ road city house:560 man#:250:1:0:black
Mr Grabble had a sweet shop and a heart like a cold potato. He hated children. "Sticky, noisy little beasts," he used to say.
@ inside man:300:1:0:black bottle:560:1:0:gold bottle:660:1:0:red
He made special sweets for them. One turned your teeth green. One made you hiccup for a week. He laughed until his chair broke.
@ inside girl:560 man:300:1:0:black
One day a very small girl named Pim came in. "What are these ones?" she asked. "Those are for grown-ups," said Mr Grabble. "Don't touch them."
@ inside girl:450
Pim was small, but she wasn't stupid. She had read the labels. When he looked away, she moved one sweet from one jar to another.
@ inside man!:450:1.1:0:black
Mr Grabble always had a sweet with his tea. He put it in his mouth. He went pink. He went small. He went HICCUP.
@ inside baby:450:1.2 girl:220
There was a baby in his big black coat, and it was very sticky and very noisy. Pim gave it a wipe. "There, there," she said. "You'll grow out of it."
= HIC!
# Aunt Agatha's Nose | rose | inside woman#:450:1.7:0:green
@ inside woman#:450:1:0:green
Aunt Agatha had the longest nose in England, and she put it into everything. She read other people's letters. She listened behind doors.
@ inside woman:300:1:0:green boy(:600
When she came to stay, she opened Leo's cupboards. "Untidy!" she said. She opened his diary. "Silly!" she said, and she read it out at dinner.
@ inside boy#:300 box:600
Leo didn't shout. He thought. Then he got a box and wrote on it: VERY PRIVATE. DO NOT PUT YOUR NOSE IN HERE.
@ night inside woman:300:1:0:green box:600
That night Aunt Agatha came down the stairs on her toes. She saw the box. Her nose began to shake. It wanted to go in. It HAD to go in.
@ night inside woman!:450:1:0:green
SNAP! Leo had borrowed something from the garden pond. It was an old turtle named Winston, and he didn't like noses. He didn't let go for two days.
@ road woman(:450:1:0:green bag:640
Aunt Agatha's nose is quite short now. She writes to Leo at Christmas. She always writes on the envelope: "I haven't looked."
= Well done, Winston.
# The Teacher Who Ate Homework | teal | inside board:560:.9 man:260:1.4:0:grey
@ inside board:560:.8 man:250:1:0:grey
Mr Crump gave more homework than any other teacher in the world. He gave homework on birthdays. He gave homework to children in hospital.
@ inside boy(:200 girl(:400 boy(:600
"Bring me twenty pages by tomorrow!" he shouted. The children wrote until their fingers were blue. But they never got their homework back.
@ corridor girl:300 door:600
Where did it go? Sadia wanted to know. After school she hid in the cupboard, and she looked through the keyhole.
@ inside man:450:1:0:grey paper:640
Mr Crump put a napkin round his neck. He took a page of maths. He put some salt on it. And he ATE it. "Mmm. Fractions," he said.
@ inside girl:300 pot:600
The next day all the children wrote their homework in a special ink. Sadia had made it at home, from forty-one very hot chillies.
@ inside man!:300:1:0:red puddle:600
At six o'clock there was a scream. Mr Crump drank a whole swimming pool. Now he teaches cooking. And there is never, ever any homework.
= Delicious.
# The Boy Who Never Washed | wood | slime:300:1.2 boy:640:1.4:0:brown hills land
@ inside boy:450:1:0:brown
Barnaby Mudd didn't wash. He didn't wash on Sundays. He didn't wash when his mother cried. "Soap," he said, "is for babies."
@ hills land boy:450:1.1:0:brown bug:680
In March, grass began to grow behind his ears. In April there were flowers. The bees followed him to school.
@ hills land boy:450:1.1:0:brown bird:650
In May a bird built a nest in his hair. Barnaby was proud of it. "I'm a garden," he told everybody. Nobody wanted to sit near him.
@ hills land sheep:600 boy!:300:1.1:0:brown
In June, sheep arrived. They liked his left arm best. A farmer came, looked at Barnaby and put up a fence. "Good land, this," he said.
@ hills land man:300 boy(:560:1.1:0:brown tree:740:.7
"I'm not land! I'm Barnaby!" shouted Barnaby. "The hill is talking," said the farmer. And he sold him to a man who wanted to build a hotel.
@ inside boy:450 bubbles
It took nine baths and a lawnmower. Now Barnaby washes twice a day. But if it rains in spring, he still gets one small daisy.
= Behind the left ear.
# The Greediest King in the World | sand | inside ruler:300:1.5 cake:640:1.5
@ inside ruler:300 cake:600
King Gorge ate eleven meals a day. The people in his country had one, and it was soup. "More!" said the king. "MORE!"
@ road ruler:300 pig:500 hen:650
He ate all the pigs and all the hens. He ate the apples on the trees, and then he ate the trees. "What else is there?" he asked.
@ inside chef:560 ruler:300
A young cook came to the palace. "I can make the biggest pie in the world," she said. "But you have to sit in the middle, to taste it."
@ inside ruler:450 pot:450:2
So the king climbed in. The cook put on the lid, and she wrote KING PIE on top. "It must rest for a week," she told him.
@ city man:200 woman:380 boy:540 girl:700
She opened the kitchen doors. All the people came in, and they carried the food home. There was enough for everybody. There always had been.
@ inside ruler(:450:.9
After a week the king climbed out, thin and very quiet. "I'm hungry," he said in a small voice. They gave him one bowl of soup. He said thank you.
= One bowl is plenty.
# Granny Grimm's Garden | night | stars moon:680 land plant:250:1.5 gran:560:1.4
@ hills land flower:300 flower:500 old#:700
Granny Grimm had the most beautiful garden in town and a sign that said: CHILDREN WILL BE TURNED INTO VEGETABLES. Everybody laughed at it.
@ hills land boy:300 pumpkin:560 pumpkin:680
Everybody laughed until Dennis Pike climbed over the wall to steal her pears. Dennis was a bully. The next day there was a new pumpkin.
@ hills land pumpkin!:450:1.4
It looked cross. It looked a lot like Dennis. "Hmm," said Jo, who sat behind him in class and had often been kicked by him.
@ hills land girl:300 old:600
Jo rang the bell. "Good morning," she said. "May I please speak to that pumpkin?" "Nobody has ever said 'please' to me," said Granny Grimm.
@ hills land girl:300 pumpkin:600
"If I ask her to change you back," Jo told the pumpkin, "will you be nice?" The pumpkin thought about soup. The pumpkin nodded.
@ hills land girl:250 boy:450:1:0:orange old:660
Dennis is a very kind boy now. He helps in the garden on Saturdays. He's a bit orange. And he never, ever goes out at Halloween.
= Please ring the bell.
# The Man Who Hated Noise | dim | city man#:450:1.6:0:grey
@ road city man#:450:1:0:grey
Mr Hush lived in a tall grey house, and he hated noise. He hated bells. He hated birds. Most of all, he hated children playing.
@ inside man:300:1:0:grey bottle:600
So he made a machine that sucked up sound. He turned it on. The bells stopped. The birds stopped. The children opened their mouths, and nothing came out.
@ road girl!:300 boy!:600
"Perfect," said Mr Hush, but he couldn't hear himself say it. It was the quietest day in the history of the town.
@ night inside man(:450:1:0:grey
At night he couldn't hear the clock. He couldn't hear the rain. He couldn't hear his own heart. For the first time, he was afraid.
@ night inside man!:300:1:0:grey bottle:600
He ran to the machine and pulled out the tube. BANG! All the sound came out at once: bells, birds, drums, babies, and a hundred children laughing.
@ road man:300:1:0:grey boy:500 girl:660
Mr Hush sat on the floor and listened to all of it. Then he went outside. "Excuse me," he said to the children. "Could you do that again?"
= Louder, please.
# The Girl with the Longest Finger | dusk | inside girl:450:1.7
@ inside girl:300 boy:600
Prudence Point told tales. "Sir! Ben's eating! Miss! Ada's talking!" she said, and she pointed. She pointed forty times a day.
@ inside girl!:450
One Monday her finger was a little longer. On Tuesday it was as long as a ruler. By Friday it was as long as a broom.
@ corridor girl(:300 broom:560
It got stuck in doors. It got stuck in the bus. When she pointed at Ben, it went up his nose. That was bad for both of them.
@ inside man:300 girl(:600
The doctor looked at it. "It's a pointing finger," he said. "I've only seen one before. It gets longer when you point at other people's mistakes."
@ inside girl:450
"How do I stop it?" asked Prudence. "Point at something good," said the doctor. She tried. "Ben drew a nice horse," she said. It got a bit shorter.
@ hills land girl:300 boy:500 girl:660:1:0:gold
It took all summer. She pointed at rainbows. She pointed at kind people. Her finger is normal now. She keeps it in her pocket on Mondays, just in case.
= Look! Something good!
# Professor Vile's Zoo | storm | gate:300 croc:600:1.4 land
@ road gate:450 man:250:1:0:plum
Professor Vile had a zoo with very small cages. The lion couldn't turn round. The elephant couldn't lie down. "Who cares?" said the professor. "Give me your money."
@ inside lion(:300 girl:600
Mei came with her school. She didn't laugh at the animals. She said "I'm sorry" to each one of them, very quietly. The old lion lifted his head.
@ night stars land monkey:300 key:600
Animals don't forget. That night the monkey took a key from the professor's pocket. It was the big one, and it opened everything.
@ night land man!:450:1:0:plum elephant:680 lion:220
Professor Vile woke up. He wasn't in his bed. He was in a very small cage. He couldn't turn round. He couldn't lie down.
@ road tiger:200 monkey:400 lion:600
In the morning there was a new sign. "THE HUMAN. Please don't feed him." The bears sold the tickets. They gave the money to Mei's school.
@ hills land man(:300:1:0:plum elephant:600
They let him out after one day. They're nicer than he is. And he opened a park with no cages at all. He's the one who cleans it.
= Be kind. We've got the key.
# The Very Bad Babysitter | night | inside witch:300:1.4 baby:640:1.4
@ inside woman:200 witch:420 girl:640
"This is Miss Slurp," said Mum. "She'll look after you tonight." Miss Slurp smiled. She had too many teeth. Then the front door closed.
@ inside witch:300 girl:560 baby:700
"Now," said Miss Slurp, "which one of you is the softest?" She put a big pot of water on the cooker. She asked where the salt was.
@ inside girl:450
Ivy was seven, and she was very calm. "Before you cook us," she said, "you have to put the baby to bed. Those are the rules."
@ inside witch:300 baby!:600
"Easy," said Miss Slurp. She put the baby down. The baby cried. She sang. The baby cried louder. She walked up and down, and up, and down.
@ night inside witch(:300 baby!:560 clock:740:.5
Eleven o'clock. Midnight. One o'clock. The baby was sick on her hat. "Doesn't it have an OFF button?" she cried. "No," said Ivy, and she turned a page.
@ inside woman:300 girl:500 baby:640
When Mum came home, there was only a hat on the floor and an open window. "Was she nice?" asked Mum. "She was very tired," said Ivy.
= Waaaah!
`.replace('| slime:300:1.2 boy:640:1.4:0:brown hills land', '| hills land sheep:250:1.2 boy:600:1.4:0:brown').replace('| gate:300 croc:600:1.4 land', '| land gate:300 lion:600:1.4')),
];
