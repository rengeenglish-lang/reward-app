/** A2: How Does It Work?, Planet Pizza (comics), Tales of the Hodja. */
import { series } from './levels.js';
const L = { level: 'A2', age: '6–8' };

export const lv2b = [
...series({ ...L, id: 'how', name: 'How Does It Work?', kind: 'Non-fiction', category: 'Science' }, `
# How Does a Plane Fly? | day | clouds plane:450:1.3
@ day land plane:450
A big plane can weigh more than sixty elephants. So how does it stay in the sky? The answer is in its wings, its engines and the air.
@ day inside paper:560 girl:250
Try this. Hold a piece of paper under your mouth and blow over the top. The paper goes UP! Moving air can lift things.
@ day clouds plane:450
A wing pushes air down as the plane moves. When you push something down, it pushes you up. This push is called lift.
@ day road plane:450
But the plane has to go fast first. That's why it needs a long road, called a runway. The engines push it forward.
@ day clouds birds:300 plane:600:.7
Birds do the same thing with their wings. But they can move them up and down, and a plane can't. So it needs engines instead.
@ dusk sun:640 hills land plane:450:.8
To come down, the pilot slows the engines. There's less lift, and the plane sinks gently. Bump! Welcome home.
= Fasten your seat belt.
# How Does a Fridge Stay Cold? | ice | inside fridge:450:1.9 ice:740:1.2
@ inside girl:300 fridge:600
Your kitchen is warm. Your fridge is cold inside. Where does the cold come from? Here's the secret: a fridge doesn't make cold. It moves heat.
@ inside bubbles puddle:450
Wet your hand and blow on it. It feels cold! When water dries, it takes heat away from your skin.
@ inside chain:450
A fridge has a long pipe inside its walls. There's a special liquid in the pipe. It turns into gas, and it takes the heat from your milk.
@ inside gears:450
Then a small motor pushes the gas to the back of the fridge. It becomes liquid again there, and it lets the heat go.
@ inside cat:560 fridge:300
That's why the back of a fridge is warm. Your cat may know this already. The liquid goes round and round, all day and all night.
@ inside boy:300 pizza:600
So don't leave the door open when you're thinking about a snack. The heat comes back in, and the fridge has to work again.
= Close the door!
# How Do Magnets Work? | mars | grid compass:450:1.8 | Science
@ inside key:300 gears:560:.6
A magnet can pull a key across a table without touching it. It looks like magic. It's a force, and it's all around you.
@ grid box:300:.8:0 box:600:.8
Every magnet has two ends. They're called north and south. North and south love each other. Snap! They jump together.
@ grid box:250:.8 box:650:.8
But two norths don't like each other. Push them together, and they push back. You can feel it, but you can't see it.
@ inside coins:300 fork key:600
Magnets don't pull everything. They pull iron and most kinds of steel. They don't pull wood, plastic or gold.
@ night stars earth:450:1
The biggest magnet near you is under your feet. The Earth itself is a magnet! That's why a compass always knows where north is.
@ sea birds:300 compass:640:.7
Some birds can feel it too. They fly thousands of kilometres and don't get lost. They have a kind of compass in their bodies.
= Stick with it!
# How Does Chocolate Grow? | room | forest land tree:300:1.2 cake:640:1.2:0:brown | Science
@ wood forest land tree:450
Chocolate grows on trees! It's true. The cacao tree lives in hot, wet places near the middle of the Earth.
@ wood forest land pear:450:1.6
Its fruit is as big as a rugby ball. Farmers cut it open. Inside there are about forty seeds in soft, white fruit. They're not sweet at all.
@ sand sun:640 land inside
The seeds sit under big leaves for some days. Then they dry in the sun. They turn brown, and they begin to smell good.
@ inside pot:450:1.2
In a factory the seeds are cooked and crushed. Now it's a thick, dark, bitter paste. Add sugar and milk, and mix it for hours. Or days!
@ sand temple:450 cup:700
Long ago, the Maya and the Aztecs drank chocolate with chilli. It wasn't sweet. Sometimes they even used the seeds as money.
@ inside girl:300 cake:600:1:0:brown
So when you eat a piece, think of the tree, the sun and the farmer. Then have another piece, for the farmer.
= One more piece.
# How Does Your Heart Work? | rose | inside heart:450:2.2 | Science
@ inside heart:560 boy:250
Close your hand. That's about the size of your heart. It's in the middle of your chest, a little to the left.
@ inside heart:450:1.2
Your heart is a pump made of muscle. It pushes your blood around your body. It started before you were born, and it has never stopped.
@ inside person:450:1.1
Your blood carries oxygen from the air to every part of you, from your toes to your ears. Then it comes back for more.
@ hills land runner:450
When you run, your legs need more oxygen. So your heart goes faster. Put two fingers on your neck and count. That's your pulse.
@ hills land elephant:300 mouse:600
A mouse's heart beats about six hundred times a minute. An elephant's beats about thirty times. Small animals live fast!
@ inside heart:300:.8 apple:480 shoe:650
Your heart will beat about a hundred thousand times today. It likes it when you run, sleep well and eat good food. It also likes a hug.
= Boom-boom. Boom-boom.
# How Do We Make a Cartoon? | teal | inside tv:450:1.7 pen:760 | Science
@ inside tv:450
A cartoon looks alive. But nothing in it really moves! It's only a lot of pictures, one after another, very, very fast.
@ inside cat:200 cat:400:1:-20 cat:600:1:-40
Each picture is a tiny bit different. The cat's leg goes up a little. In the next one it goes up a little more.
@ inside eye:450:1.2
Your eyes and your brain join the pictures together. If you see twelve or more in one second, you see a cat running.
@ inside girl:300 pen:480 paper:640
Long ago, people drew every picture by hand. One film needed hundreds of thousands of drawings! Today, many artists use computers.
@ inside mic:300 man:600
Then actors come in and do the voices. Other people make the sounds. Two halves of a coconut can be a horse!
@ inside book:450:1.4
You can make one too. Draw a ball in the corner of every page of a notebook. Move it a little each time. Then flip the pages!
= Flip, flip, flip!
# How Does Soap Work? | ice | inside bubbles bottle:450:1.8 | Science
@ inside boy:300 puddle:600
Your hands are covered in oil and dirt after lunch. You try water. The water just runs away. Oil and water are not friends.
@ inside bottle:450:1.2
You need somebody in the middle. That's soap! Each tiny bit of soap has two ends. One end loves water. The other end loves oil.
@ inside bubbles
The oil end holds on to the dirt. The water end holds on to the water. When you wash your hands, the dirt has to go too!
@ inside germ:300 germ:600:.8
Soap can also break some germs open, like balloons. Pop! That's why doctors tell you to use it.
@ inside clock:450:.9
But it needs time. Twenty seconds is good. That's the same as singing "Happy Birthday" twice.
@ inside boy:300 girl:600 bubbles
So wash before you eat and after the toilet. And sing loudly! The germs hate your voice, or perhaps your family does.
= Happy birthday to you!
# How Do Whales Breathe? | deep | sea whale:450:1.6 | Animals
@ deep sea whale:450
A whale lives in the sea, but it isn't a fish. It has warm blood, it gives milk to its babies, and it breathes air. Just like you!
@ day sea whale:450
A whale's nose is on top of its head. It's called a blowhole. The whale comes up, opens it, and WHOOSH! Old air goes out.
@ day sea whale:560 girl:200
The cloud that you see isn't really water from the sea. It's mostly warm, wet breath, like your breath on a cold day. It smells of fish.
@ deep rays bubbles whale:450
Then the whale takes a deep breath and dives. Some whales can stay under water for more than an hour. How long can you hold your breath?
@ deep dark whale:450
How do they sleep? A whale can't go completely to sleep because it has to remember to breathe. So scientists think that half of its brain sleeps at a time.
@ day sea whale:330 whale:650:.4
A baby whale is born under the water. Its mother helps it up to the top. There it takes its very first breath. Hello, sky!
= WHOOSH!
# How Does the Internet Find a Cat? | dim | grid cat:300:1.5 laptop:640:1.4 | Science
@ inside girl:300 laptop:600
You type "funny cat video". Less than a second later, there is a cat on your screen. Where did it come from?
@ grid letter:300:.8 letter:600:.8
Your computer sends out a very small message: "Cat, please." It's like a letter with an address on it.
@ grid net:450:1.2
The message jumps from machine to machine. It goes along wires and through the air. It can cross half the world in a blink.
@ deep sea whale:640:.7 chain:300
Most messages between continents don't go to space. They go through long cables at the bottom of the sea! Fish swim over your cat video.
@ dim screens
The video is in a big building full of computers. They're always on. They cut the video into thousands of tiny pieces and send them to you.
@ inside girl:300 cat:600
Your computer puts the pieces in the right order. And there he is! He falls off a table. All that work, for a cat.
= Totally worth it.
# How Does a Rainbow Happen? | storm | hills rainbow:450:1.7:-60 land girl:450:1.1 | Science
@ storm rain sun:640 hills land
You need three things for a rainbow: sun, rain, and you. You have to stand in the right place, with the sun behind you.
@ day sun:450:1.4 clouds
Sunlight looks white, but it's a mix of colours. They travel together, like children in a school line.
@ day rain clouds
When the light goes into a drop of rain, it bends. Each colour bends a little differently. So the line breaks up.
@ day clouds eye:450
The light hits the back of the drop, turns round and comes out again. Red goes to one place, and violet goes to another.
@ day hills rainbow:450:1.3:-20 land girl:300 boy:600
Millions of drops do this together, and you see red, orange, yellow, green, blue, indigo and violet. The person next to you sees different drops. So your rainbow is only yours!
@ day clouds plane:450
From the ground we see half a circle. From a plane, if you're lucky, you can see the whole thing: a rainbow like a ring.
= This one is yours.
`.replace('fork key', 'key').replace('sun:640 land inside', 'sun:640 land')),
...series({ ...L, id: 'pizza', name: 'Planet Pizza', comic: 1 }, `
# First Delivery | night | stars planet:680:.7:-160 astronaut:280:1.4 pizza:520:.9
@ stars rocket:600 astronaut:300
* The year is 3021. Zara has a new job.
astronaut> Planet Pizza! Any planet in thirty minutes!
@ inside robot:560 astronaut:250
robot> I'm Crust. I'm your navigator. I'm afraid of space.
---
@ stars planet:450:1
* Their first order is from Planet Gloop.
@ inside robot!:300 astronaut:600
robot> Nobody comes back from Gloop!
astronaut> Did they order extra olives?
@ mars land slime:560 astronaut:250
slime> GLOOOOP.
---
@ mars land slime#:450:1.4
slime> GLOOP GLOOP GLOOP!
@ mars land robot!:300 astronaut:600
robot> It says it will eat us!
@ mars land astronaut:300 slime:600
astronaut> Or... it says "You're late".
---
@ mars land pizza:450 slime:640
!300 NOM!
@ mars land slime:560:1.3 astronaut:250
slime> Gloop.
astronaut> Five stars! He gave us five stars!
= Real stars. Very hot.
# Pineapple | sand | stars land alien#:280:1.4 alien#:640:1.4:0:pink
@ stars planet:300:.5 planet:640:.5
* Two planets have been at war for 200 years.
@ mars land alien#:300 alien#:640:1:0:pink
alien> PINEAPPLE ON PIZZA!
@ mars land alien#:450:1:0:pink
off> NEVER ON PIZZA!
---
@ stars rocket:450:.8
* Both planets order one pizza each.
@ inside robot!:300 astronaut:600
robot> If we give them the wrong ones, it's the end of everything.
@ inside astronaut!:450
astronaut> Crust... the boxes look the same.
---
@ mars land alien:300 pizza:600
* They open the wrong boxes. They take a bite.
@ mars land alien!:450
alien> This is...
@ mars land alien!:450:1:0:pink
alien> ...quite nice.
---
@ mars land alien:300 alien:600:1:0:pink
alien> We fought for 200 years about THIS?
@ inside astronaut:300 robot:600
astronaut> Tell nobody that it was a mistake.
robot> I'm writing "peace plan".
= Half and half.
# The Black Hole | dim | stars hole:600:1.3:-120 rocket:260:1.1
@ inside robot!:300 astronaut:600
robot> WARNING! Black hole! It eats everything!
@ stars hole:600:.8:-60 rocket:250:.7
* The rocket can't get away.
---
@ inside astronaut:450
astronaut> What do we know about it?
@ inside robot(:450
robot> It's always hungry.
@ inside astronaut!:450
astronaut> ALWAYS HUNGRY?
@ inside robot!:450
robot> Oh no. I know that face.
---
@ stars hole:640:1:-60 pizza:350:.5:-100 pizza:450:.5:-60
* They throw in forty pizzas.
@ stars hole:450:1.2:-40
!450 BUUURP!
---
@ stars rocket:450
* The rocket flies out at the speed of light.
@ inside robot:300 astronaut:600
robot> Forty pizzas! Who's going to pay?
astronaut> It left a tip. Look: a new star.
= Open twenty-four hours.
# Too Many Crusts | teal | inside robot:200:1.1 robot:450:1.3 robot:700:1.1
@ inside robot:300 astronaut:600
robot> I've got too much work! I need help!
@ inside robot:300 box:600
* So he presses COPY.
@ inside robot:250 robot:450 robot:650
!450 POP POP!
---
@ inside robot:300 robot:600
robot> Now I can rest! You drive.
robot> No, YOU drive. I want to rest.
@ inside robot:200 robot:400 robot:600 robot:780
* They all press COPY.
---
@ inside astronaut!:450 robot:150 robot:300 robot:620 robot:780
astronaut> WHY ARE THERE NINETY-SIX OF YOU?
@ inside robot:300 robot#:600
robot> I'm the real one!
@ inside robot#:450
robot> No, I AM!
---
@ inside astronaut:300 spider:600
astronaut> OK. Who wants to go outside, into deep space?
@ inside robot!:560 astronaut:250
* Ninety-five hands go up. One robot hides under the table.
astronaut> There you are, Crust.
= I'd know you anywhere.
# The Smallest Planet | rose | stars planet:450:.8:-60 bug:450:.7
@ stars planet:600:.3 rocket:300:.7
* This planet is as big as a football pitch.
@ stars land astronaut:300 bug:600
bug> Welcome! I'm the king. I'm also the police and the postman.
@ stars land astronaut:450
astronaut> Do you live here alone?
---
@ stars land bug(:450
bug> Yes. I ordered a FAMILY pizza.
@ stars land bug(:450
bug> But I haven't got one.
@ stars land astronaut:300 robot:560 bug:740
* Nobody says anything for a while.
---
@ stars land astronaut:300 robot:600
astronaut> Our next delivery is in an hour.
robot> It's in TEN MINUTES.
@ stars land astronaut:300 robot:560
astronaut> In an HOUR, Crust.
@ stars land robot:450
robot> ...Yes. My clock is wrong.
---
@ stars land astronaut:200 pizza:400 bug:560 robot:740
bug> So then I arrested myself!
!400 HA HA!
@ stars rocket:300:.6 planet:640:.3
* Now they stop there every Friday.
= Table for four.
# Space Pirates | mars | stars ship:450:1.1 pirate:220:1.1
@ stars rocket:300:.6 ship:640:.6
* A pirate ship!
@ inside pirate:300 astronaut:600
pirate> Give us your money, your ship and your pizza!
@ inside astronaut:450
astronaut> OK. What size?
---
@ inside pirate:450
pirate> What?
@ inside astronaut:450
astronaut> Small, medium or large? Thin or thick?
@ inside pirate!:300 astronaut:600
pirate> I... er... thick?
astronaut> And your address, please?
---
@ inside pirate:450
pirate> The secret pirate moon. Second cave on the left.
@ inside robot:450
!450 TAP TAP
@ inside robot:450
robot> Sent to the space police.
---
@ stars land pirate(:300 robot:600:1:0:blue
robot> You are under arrest.
pirate> I TOLD them my ADDRESS!
@ inside astronaut:300 pirate(:600
astronaut> Your pizza, sir. Prison, room 12.
= Thirty minutes. Always.
# The Customer Is a Star | dusk | sun:600:2 stars rocket:240:.9
@ inside robot:300 astronaut:600
robot> The next customer is... the Sun.
astronaut> Which son?
@ inside robot(:450
robot> THE Sun.
@ stars sun:600:1.5 rocket:250:.6
* It's six thousand degrees.
---
@ stars sun:450:1.6
off> HELLO. I SMELLED CHEESE.
@ inside astronaut!:300 robot:600
astronaut> The pizza is burning!
robot> WE are burning!
---
@ stars sun:450:1.6
off> OH. EVERYBODY SAYS THAT. NOBODY EVER STAYS.
@ inside astronaut:450
astronaut> He's lonely.
@ inside robot:450
robot> He's five billion years old. He's used to it.
---
@ hills land sun:640 astronaut:300 robot:480
* So they went home and they waved.
astronaut> Good morning! We can see you from here!
@ day sun:450:1.6
off> OH! GOOD MORNING!
= It was a very sunny day.
# Bad Review | storm | inside phone:450:1.4 robot(:720:1.1
@ inside robot(:300 astronaut:600
robot> We got a bad review. One star.
@ inside phone:450
* "Cold pizza. Ugly robot."
@ inside robot(:450
robot> Ugly?
---
@ inside astronaut#:450
astronaut> Who wrote it?
@ inside robot:450
robot> Someone called NoNamePlease7.
@ stars rocket:450
!450 ZOOM!
---
@ stars land house:560:.7 astronaut:250
!450 DING DONG
@ inside alien!:600:.7 astronaut:300
alien> Oh. It's you. You're... real people.
---
@ inside alien(:300:.7 robot:600
alien> I was bored. I've never even eaten pizza.
robot> You've never eaten PIZZA?
@ inside alien:300:.7 pizza:480:.7 robot:680
alien> ...This is amazing. And you're not ugly at all.
= New review: ten stars.
# The Lost Dog of Pluto | ice | stars snow land dog:450:1.7
@ ice stars snow land astronaut:300 dog:600
* On Pluto, there's a dog.
astronaut> Hello! Where's your family?
@ inside dog(:450
dog> Woof.
@ inside robot:450
robot> He says that he's lost. I speak Dog.
---
@ inside robot:300 dog:600
robot> He says it's a blue planet. With balls.
@ inside astronaut:450
astronaut> Blue... with balls?
@ inside dog:450
dog> Woof woof.
@ inside robot:450
robot> And postmen.
---
@ stars earth:450:.9
astronaut> EARTH!
@ hills land dog:450
!450 WOOF!
---
@ hills land girl!:600 dog:300
girl> LAIKA! You came BACK!
@ hills land astronaut:300 robot:560
robot> Are you crying?
astronaut> No. There's an onion in my helmet.
= Good dog.
# Closed for Holidays | day | sun:660 sea palm:700 astronaut:280:1.2 robot:480:1.2
@ stars rocket:450
* Zara and Crust haven't had a holiday for three years.
@ day sea palm:700 astronaut:300 robot:500
astronaut> Two weeks! No phones! No pizza!
---
@ day sea robot:450
* Day 1.
robot> This is nice.
@ day sea astronaut:450
* Day 2.
astronaut> Very nice.
@ day sea robot(:450
* Day 3.
robot> The sun looks like a pizza.
@ day sea astronaut(:450
* Day 4.
astronaut> Everything looks like a pizza.
---
@ day sea man(:300 astronaut:600
man> There's no food on this beach. I'm so hungry.
@ day sea astronaut:300 robot:600
* They look at each other.
astronaut> No.
robot> No.
---
@ day sea fire:450 man:250 astronaut:600 robot:760
!450 SIZZLE!
@ dusk sun:640 sea astronaut:300 robot:560
astronaut> Best holiday ever.
robot> Table nine wants extra cheese!
= Planet Pizza: always open.
`),
...series({ ...L, id: 'hodja', name: 'Tales of the Hodja' }, `
# The Pot That Had a Baby | room | inside pot:330:1.4 pot:640:.7 hodja:760:1
@ road house:640 hodja:250 man:430
One day Nasreddin Hodja borrowed a big pot from his neighbour. The next day he brought it back, and there was a little pot inside it.
@ road hodja:300 man:600 pot:450:.4
"What's this?" asked the neighbour. "Your pot had a baby," said the Hodja. The neighbour didn't believe it. But he took the little pot.
@ road man:300 hodja:600 pot:450:.9
Some days later the Hodja asked for the big pot again. "Of course!" said the neighbour. "Take it! Take my best one!" He was hoping for twins.
@ inside man(:450
A week went by, and then another. The pot didn't come back. The neighbour went to the Hodja's house and knocked on the door.
@ road hodja(:300 man:600
"I have bad news," said the Hodja sadly. "Your poor pot has died." "Died?" shouted the neighbour. "Pots can't DIE!"
@ road hodja:300 man!:600
"You believed that it had a baby," said the Hodja. "So why can't you believe that it has died?"
= A good question.
# Eat, My Coat! | sand | inside hodja:300:1.5 cake:640:1.3
@ road hodja:300 house:640
A rich man was giving a big dinner. The Hodja had worked in his garden all day, so he went in his old, dirty coat.
@ inside man#:300 hodja:600
Nobody said hello to him. Nobody gave him a chair. The servants looked at his coat and walked past with the soup.
@ road hodja:450
So the Hodja went home. He washed his face, and he put on his best coat, with a beautiful collar. Then he went back to the dinner.
@ inside man:300 hodja:600
"Welcome, Hodja! Sit here, next to me!" said the rich man. They gave him the best chair and the biggest plate.
@ inside hodja:450 pot:640
The Hodja took a spoon of soup and put it in his sleeve. "Eat, my coat, eat!" he said. Everybody stopped talking. "What are you doing?"
@ inside hodja:300 man(:600
"I was here before, and nobody fed me," said the Hodja. "Then my coat came, and it got a chair. So the dinner must be for the coat."
= Eat, my coat, eat!
# The Donkey Counts to Nine | wood | hills land donkey:300:1.4 donkey:640:1.4
@ hills land donkey:300 donkey:500 donkey:700
The Hodja was taking ten donkeys to the market. He got tired, so he climbed on one of them. Then he counted. "One, two... nine!"
@ hills land hodja!:300 donkey:600
"One is missing!" He got off and counted again. "One, two, three... ten." Good! They were all there. He climbed on, and he counted again.
@ hills land donkey:450 hodja:450:.9:-90
"Nine! Again!" He got off. Ten. He got on. Nine. It was very hot, and the Hodja was very worried.
@ hills land man:300 hodja:560
A friend came along the road. "Help me!" said the Hodja. "When I ride, I've got nine donkeys. When I walk, I've got ten."
@ hills land man:250 donkey:560 hodja:560:.9:-90
The friend looked at him, sitting up there. He started to laugh. "I can see eleven," he said. The Hodja looked down. "Oh," he said.
@ dusk sun:640 hills land hodja:300 donkey:600
He walked the rest of the way. "It's better to walk with ten donkeys," he said, "than to ride and lose one."
= One... two... oh.
# Looking for the Ring | night | stars moon:680 road street:450 hodja:280:1.4
@ night road street:560 hodja:300
It was late. The Hodja was on his hands and knees in the street, under the lamp. "Have you lost something?" asked his neighbour.
@ night road street:560 hodja:300 man:460
"My ring," said the Hodja. The neighbour was a kind man, so he got down on his knees too. They looked, and they looked.
@ night road street:560 hodja:250 man:420 woman:700
Another neighbour came, and then another. Soon the whole street was looking under the lamp. There was no ring.
@ night road man:300 hodja:560
"Where exactly did you lose it?" asked the neighbour at last. "In my house," said the Hodja. "In the cellar."
@ night road man#:300 hodja:560
"In your HOUSE?" cried everybody. "Then why are you looking out here?" "Because it's dark in the cellar," said the Hodja.
@ night road street:560 hodja:300
"There's much more light out here." People still laugh about it. But how often do we look for things where it's easy, and not where they are?
= Bring a lamp.
# You're Right | teal | inside hodja:450:1.5 man:200:1.1 woman:700:1.1
@ inside man#:300 hodja:560
For some time the Hodja was the judge of the town. One day a man came in. He was very angry, and he told his story.
@ inside man:300 hodja:560
The Hodja listened to every word. He thought about it. "You're right," he said. The man went out with a big smile.
@ inside hodja:300 man#:600:1:0:red
Then the other man came in. He was angry too. He told the same story, but in his story everything was different.
@ inside hodja:300 man:600:1:0:red
The Hodja listened to every word again. He thought about it again. "You're right," he said. This man also went out with a big smile.
@ inside hodja:300 woman#:600
The Hodja's wife had been listening behind the door. "Hodja!" she said. "They can't BOTH be right! That's impossible!"
@ inside hodja:300 woman:600
The Hodja looked at his wife. He listened to every word. He thought about it for a long time. "You know," he said, "you're right too."
= You're right.
# What If It Works? | deep | sea hodja:300:1.4 cup:640:1.4
@ day sea hodja:450
One morning people saw the Hodja by the big lake. He had a bowl of yoghurt and a spoon. He was putting yoghurt into the water.
@ day sea hodja:300 man:600
"What are you doing, Hodja?" asked a man. "I'm making yoghurt," said the Hodja. You make yoghurt by putting a spoon of old yoghurt into warm milk.
@ day sea man:300 woman:480 hodja:680
"But this is a LAKE!" said the man. "It's water, not milk! A lake can't turn into yoghurt!" Everybody was laughing.
@ day sea hodja:450
The Hodja put in another spoon. He stirred it carefully. He tasted it. It tasted of lake.
@ day sea hodja:300 man:600
"You're right," he said. "It probably won't work." He looked at the enormous, shining lake, and his eyes were shining too.
@ day sun:640 sea hodja:450
"But just think," said the Hodja. "What if it DOES?"
= What if?
# The Smell of Soup | mars | inside pot:450:1.7 coins:740:.9
@ road house:560 man:250:1:0:brown
A poor man had one piece of dry bread. He stood outside a restaurant and held it over the steam from a big pot of soup.
@ road chef#:560 man:250:1:0:brown
The bread got soft, and it smelled wonderful. He ate it. The cook ran out. "You took the smell of my soup!" he shouted. "Pay me!"
@ inside chef#:250 man(:450:1:0:brown hodja:680
The poor man had no money. So the cook took him to the Hodja. "He used my smell," he said, "and he won't pay for it."
@ inside hodja:300 coins:560
The Hodja put his hand in his own pocket. He took out some coins. He held them next to the cook's ear, and he shook them. Clink, clink, clink.
@ inside hodja:300 chef:600
"Did you hear that?" he asked. "Yes," said the cook, and he held out his hand. The Hodja put the coins back in his pocket.
@ inside hodja:300 chef!:600
"You're paid," he said. "The sound of money is the right price for the smell of soup."
= Clink, clink.
# The Loud Coat | dusk | night house:300:1.1 stairs:640:.8 hodja:560:1
@ night road house:560 man:250
The Hodja's neighbour heard a terrible noise in the night. BUMP, BUMP, BUMP, CRASH! It came from the Hodja's house.
@ day road man:300 hodja:560
In the morning he said, "Hodja, what was that noise?" "Oh, nothing," said the Hodja. "My coat fell down the stairs."
@ road man:300 hodja:560
The neighbour thought about this. "Your coat?" he said. "Yes, my coat." "Can a coat make so much noise?"
@ road man:300 hodja(:560
The Hodja looked at the sky. He looked at his shoes. He moved his arm very slowly, and he made a face. "Well," he said.
@ road hodja:450
"It wouldn't make so much noise normally." He looked up and down the street. Then he said quietly:
@ inside stairs:560 hodja:300
"But I was inside it."
= Bump, bump, bump.
# The Man on the Roof | day | clouds land house:560:1.4 hodja:250:1.2
@ day hills land house:560 hodja:560:.6:-215
The Hodja was on the roof of his house. He was mending a hole. It was difficult, and it was very hot.
@ day road house:640 man:250:1:0:brown
A stranger knocked at the door. "Hello up there!" he called. "Can you come down for a minute? I want to ask you something."
@ day hills land ladder:450 hodja:300
So the Hodja climbed all the way down the ladder. He was hot, and his knees hurt. "What is it?" he asked.
@ road man:300:1:0:brown hodja:560
"Can you give me some money?" said the man. "Why didn't you ask me when I was on the roof?" "I didn't want to shout," said the man.
@ hills land ladder:450 hodja:300 man:600:1:0:brown
The Hodja smiled. "Come with me," he said. They climbed the ladder, up and up, to the very top. The man was tired and out of breath.
@ day clouds house:450:1.2 hodja:380:.6:-250 man:520:.6:-250:brown
"Now," said the Hodja, "about the money. The answer is no." "Why didn't you tell me down there?" cried the man. "I didn't want to shout," said the Hodja.
= Going down?
# Whose Donkey Is It? | rose | hills land donkey:450:1.6 hodja:200:1.1
@ road man:560 hodja:300
A neighbour came to the Hodja's gate. "Can I borrow your donkey today?" he asked. This neighbour never brought things back.
@ road hodja:300 man:560
"I'm so sorry," said the Hodja. "My donkey isn't here. I've already given him to somebody else."
@ road house:600 man:250
"Oh well," said the neighbour. "Another day." And at that moment there was a loud noise behind the house. HEE-HAW! HEE-HAW!
@ road man:300 hodja!:560
"Hodja!" said the neighbour. "I can HEAR your donkey! He's right there, behind the house!"
@ road hodja#:300 man:560
The Hodja stood up very straight. "I'm surprised at you," he said. "I'm an old man with a long white beard."
@ road hodja:250 donkey:560 man!:760
"Who are you going to believe?" said the Hodja. "Me, or a DONKEY?"
= Hee-haw.
`.replace('| night house:300:1.1', '| night land house:300:1.1')),
];
