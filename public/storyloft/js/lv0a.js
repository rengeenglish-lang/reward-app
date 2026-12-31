/** Pre-A1, first words: Moz the Cat, Bop and Zip (comics), Silly Rhymes. */
import { series } from './levels.js';
const L = { level: 'Pre-A1', age: '3–5' };

export const lv0a = [
...series({ ...L, id: 'moz', name: 'Moz the Cat' }, `
# Moz Is Big | day | hills land cat:450:2
@ hills land cat:450:.6
This is Moz. Moz is small.
@ inside cat:300:.8 fish:600:.7
Moz eats a fish.
@ inside cat:330:1.1 cake:620
Moz eats a cake.
@ inside cat:300:1.5 pizza:650
Moz eats a pizza!
@ inside cat:300:1.9 bed:700:.6
Moz is big. The bed is small.
@ night stars moon:680 cat:450:1.9
Good night, big Moz!
= Good night, Moz!
# No, Moz! | room | inside cat:300:1.9 cup:650:1.6:0:blue
@ inside cat:280 cup:600:1:0:blue
A cup. A nice blue cup.
@ inside cat:420 cup:580:1:0:blue
No, Moz!
@ inside cat:420:1.2 cup:600:1:-60:blue
No, no, Moz!
@ inside cat:300:1.2 puddle:600
Oh, Moz.
@ inside cat:260 plant:600
A plant. A nice green plant.
@ inside cat:430:1.3 plant:620
NO, MOZ!
= Yes, Moz.
# Moz and the Box | sand | inside box:560:2 cat:270:1.3
@ inside gift:450:1.5
A present for Moz!
@ inside ball:300 cat:600
It is a ball. No, thank you.
@ inside fish:300:.8 cat:620
It is a fish. No, thank you.
@ inside bed:350:.8 cat:700
It is a bed. No, thank you.
@ inside box:350:1.4 cat:680
It is a box. Just a box.
@ inside cat:450:1.1:-70 box:450:1.5
YES! Thank you!
= I love my box.
# Moz Can Fly? | day | clouds hills land cat:450:1.7:-90
@ hills land birds:560 cat:250
Birds can fly.
@ hills land bee:560:1 cat:250
Bees can fly.
@ hills land tree:560:1.1 cat:560:.7:-140
Can Moz fly?
@ clouds cat:450:1.2:-190
One, two, three, jump!
@ hills land puddle:450:1.5 cat:450:1.2:-10
Splash! Moz can swim.
@ hills land birds:600 cat:300:1.2
Birds can fly. Moz can not.
= Moz can nap.
# Moz Is a Dog | rose | hills land dog:600:1.5 cat:260:1.5
@ hills land dog:600 cat:260
Hello, dog. Hello, cat.
@ hills land dog:600 ball:450 cat:260
The dog runs. Moz runs.
@ hills land dog:640 cat:300 puddle:450:1.5
The dog jumps. Moz jumps.
@ hills land dog:640 bones:250:.5
The dog eats a bone.
@ hills land cat:300:1.2 bones:600:.4
Yuck! Yuck! Yuck!
@ inside cat:300:1.2 fish:600:.7
Moz is a cat.
= Meow. Not woof.
# Moz at School | teal | board:560:.9 land cat:240:1.7
@ road house:200 cat:450 school:680:.6
Moz goes to school.
@ inside board:540:.8 cat:200:1.1
A, B, C. Meow, meow, meow.
@ inside board:540:.8 cat:200:1.1 ball:700
One, two, three. Meow!
@ inside desk:450:1.2 cat:450:.8:-96
Sit down, Moz. No, not there!
@ inside girl:200 boy:700 cat:450:1.2
All the children love Moz.
@ inside star:600:1.2 cat:270:1.3
A star for Moz!
= School is good.
# Moz and the Moon | night | stars moon:600:2 land cat:260:1.5
@ stars moon:640:1.3 land cat:260
Look! A big white ball.
@ stars moon:640:1.3 land cat:300 ladder:560:1
Moz goes up, up, up.
@ stars moon:640:1.3 land tall:350:.8 cat:350:.7:-200
Up to the top!
@ stars moon:640:1.3 clouds cat:300:1:-150
The ball is too far.
@ stars moon:300 land puddle:560:1.6 orb:560:.3 cat:260
Look! A ball in the water.
@ stars moon:300 land puddle:560:1.6 cat:560:1.2
Splash! No ball. Wet cat.
= Good night, Moon.
# Moz Is Hiding | wood | forest land box:450:1.6 cat:690:.8
@ inside girl:450
Where is Moz?
@ inside girl:200 bed:560
Is Moz in the bed? No.
@ inside girl:200 box:600:1.4
Is Moz in the box? No.
@ inside girl:200 bag:600:1.4
Is Moz in the bag? No.
@ inside girl:260 fish:620:.6
Fish! Fish for Moz!
@ inside girl:260 cat:620:1.4
Here is Moz!
= Moz loves fish.
# Bath Time, Moz | ice | bubbles land cat:450:1.8
@ inside puddle:300 cat:450:1.2
Moz is dirty.
@ inside girl:250 cat:640
Bath time, Moz!
@ inside girl:200 bed:560 cat:760:.8
Moz runs. Moz hides.
@ inside girl:420 cat:640:1.1
Here you are!
@ inside bubbles cat:450:1.3
Splish! Splash! Splosh!
@ inside girl:600:1 cat:300:1.2 puddle:600:1.6
Moz is clean. I am wet!
= A clean, cross cat.
# Moz Has a Friend | dusk | sun:680 hills land cat:290:1.5 mouse:620:1.6
@ inside cat:260:1.2 mouse:640
A mouse! Run, mouse, run!
@ inside cat:300:1.2 mouse!:600
Stop! says the mouse.
@ inside cat:260:1.2 pizza:450:.8 mouse:660
Do you want pizza?
@ inside cat:260:1.2 pizza:450:.6 mouse:660
Moz sits. Moz eats.
@ inside cat:280:1.2 ball:460 mouse:640
Moz and the mouse play.
@ night stars moon:650 land cat:330:1.2 mouse:540
Good night, friend.
= Friends eat pizza.
`),
...series({ ...L, id: 'bop', name: 'Bop and Zip', comic: 1 }, `
# Hello, Zip! | day | hills land robot:300:1.3 dog:620:1.4
@ hills land robot:300
robot> Hello! I am Bop.
@ hills land dog:560
dog> Woof! I am Zip.
---
@ hills land robot:250 dog:620
robot> Are you a cat?
@ hills land dog#:450:1.3
dog> No!
@ hills land robot:450
robot> Are you a cow?
---
@ hills land dog#:450:1.5
dog> NO! I am a dog!
@ hills land robot:250 dog:620
robot> Good! I like dogs.
---
@ hills land robot:300 dog:600 heart:450:.5:-170
!450 WOOF!
@ hills land sun:640 robot:300 dog:560
robot> We are friends.
dog> Yes!
= Friends!
# Red Ball | sand | hills land ball:450:1.6 robot:230:1.2 dog:680:1.1
@ hills land robot:250 ball:380 dog:660
robot> A red ball!
dog> Me! Me! Me!
@ hills land ball:450:1:-160
!450 KICK!
---
@ hills land tree:450:1 ball:470:.8:-120
* Oh no.
@ hills land dog:450
dog> Up there!
@ hills land robot:450
robot> I can help.
---
@ hills land tree:560:1.2 robot:300:1.2
robot> I am tall!
@ hills land robot:300 ball:480 dog:680
dog> Good Bop!
---
@ hills land ball:450:1:-120
!450 KICK!
@ sea ball:600 robot:200 dog:350
dog> Oh, Bop.
= Splash!
# Zip Is Hungry | room | inside dog:330:1.6 pizza:650:1.3
@ inside dog:300 robot:620
dog> I am hungry.
robot> Here is a sock.
@ inside sock:450 dog:700
dog> No!
---
@ inside robot:250 dog:620 shoe:450
robot> Here is a shoe.
@ inside dog#:450:1.2
dog> No! No!
@ inside robot:450
robot> Here is a book.
---
@ inside dog#:450:1.8
dog> I want FOOD!
---
@ inside robot:250 pizza:450 dog:680
robot> Is this food?
@ inside dog:450:1.4
dog> YES!
@ inside robot:300 sock:560 
robot> I like the sock.
= Yum!
# Boo! | night | stars moon:640 land ghost:560:1.4 robot:230 
@ stars moon:640 land robot:300 dog:560
* It is night.
@ stars land dog!:300 ghost:650
!450 BOO!
---
@ stars land dog!:300 robot:600
dog> A ghost!
@ stars land ghost:450
ghost> Boo! Boo!
@ stars land robot:450
robot> Hello, ghost.
---
@ stars land robot:240 ghost:450 dog:680
robot> Do you want cake?
@ stars land ghost:450:1.2
ghost> Cake? Yes!
---
@ inside robot:200 cake:400 ghost:560 dog:760
dog> A good ghost!
@ stars moon:300 land ghost:500
ghost> Thank you! Boo!
= Good night. Boo!
# It Is Raining | storm | rain clouds land umbrella:450:1.15 dog:680
@ rain clouds land dog:450
dog> It is raining!
@ rain clouds land robot!:300 dog:620
robot> Oh no! I am a robot!
---
@ rain land robot:450
robot> Is a leaf good?
@ rain land leaf:300 robot(:560
robot> No.
@ rain land robot:300 cup:600
robot> Is a cup good?
---
@ rain land robot(:300 dog:620
robot> No!
@ rain land umbrella:450:1.3 dog:660
dog> Here you are!
---
@ rain land robot:380 umbrella:450:1.3 dog:560
robot> Thank you, Zip!
@ day sun:600 hills land robot:300 dog:600
dog> Look! Sun!
= Hello, sun!
# Big and Small | rose | hills land elephant:620:2 mouse:250
@ hills land elephant:600:1.4 robot:220
robot> You are big!
@ hills land mouse:450
mouse> I am small.
---
@ hills land elephant:450:1.3
elephant> I am strong.
@ hills land mouse:350 box:600:.4
mouse> I am fast.
@ hills land mouse:650 elephant:300
!480 ZOOM!
---
@ hills land elephant(:450:1.5
elephant> My ball is in the hole!
@ hills land mouse:300 elephant:620
mouse> I am small. I can go in!
---
@ hills land mouse:350 ball:500
mouse> Here!
@ hills land elephant:560:1.4 mouse:560:.7:-160
elephant> Small is good.
mouse> Big is good!
= Big friend, small friend.
# Zip's New Hat | teal | hills land dog:450:1.7 hat:640:1.2
@ hills land dog:300 hat:600
dog> A hat!
@ hills land hat:560:1.4 robot:250
robot> Is it a bed?
---
@ hills land dog:450
dog> No.
@ hills land hat:560 robot:300
robot> Is it a cup?
@ hills land dog#:450
dog> No!
---
@ hills land bird:560 hat:560:1 robot:220 
* A bird comes.
@ hills land hat:450:1.2 egg:450:.6:-60
!450 POP!
---
@ hills land dog:300 hat:600 egg:600:.6:-60
dog> It is a house!
@ hills land dog:300 robot:620
robot> A hat-house!
= Shhh! Baby birds.
# Who Is It? | dim | inside door:560:1.4 dog:260:1.4
@ inside door:600 dog:300
!450 KNOCK!
@ inside dog:300 robot:620
dog> Who is it?
---
@ inside door:450
off> It is me.
@ inside dog:300 robot:620
robot> Who is me?
@ inside door:450
off> I am green.
---
@ inside dog!:300 robot!:620
dog> A monster?
robot> A crocodile?
@ inside door:450
off> I have big eyes.
---
@ inside ajar:560 frog:330
frog> It is me! Frog!
@ inside frog:300 dog:500 robot:720
dog> Hello, Frog! Come in!
= Knock, knock!
# The Race | sand | sun:680 road dog:620:1.3 robot:260:1.2
@ hills road robot:300 dog:600
robot> One, two, three...
@ hills road dog:560
!300 GO!
---
@ hills road dog:450
dog> I am fast!
@ hills road robot:450
robot> I am slow.
@ hills road dog:300 cat:620
dog> A cat! Hello, cat!
---
@ hills road dog:250 cat:450 tree:700
dog> A tree! Hello, tree!
@ hills road robot:450
robot> Step. Step. Step.
---
@ hills road robot:500 flag:680
robot> I am first!
@ hills road dog:300 robot:600
dog> Well done, Bop!
= Slow is OK.
# Good Night, Bop | night | stars moon:640:1.5 bed:420:1.4 robot:700
@ night stars moon:640 inside window:640 robot:300
robot> I am sleepy.
@ inside bed:560 robot:250
robot> Good night, bed.
---
@ inside dog:300 bed:600
dog> Good night, Bop.
@ inside lamp:450
!450 CLICK
@ inside dark robot!:450
robot> It is dark!
---
@ inside dark robot(:300 dog:600
robot> I am scared.
@ inside dark dog:450:1.3
dog> I am here.
---
@ inside dark bed:500:1.2 robot:200 dog:760
robot> Now I am not scared.
@ stars moon:450 clouds
* Zzz. Zzz. Zzz.
= Zzz.
`),
...series({ ...L, id: 'rhyme', name: 'Silly Rhymes' }, `
# A Pig in a Wig | rose | inside pig:450:2 wig:450:2:-262
@ inside pig:450:1 wig:450:1:-131
A pig in a wig.
@ inside bear:450:1 stool:700
A bear on a chair.
@ inside mouse:300:1.1 house:600
A mouse in a house.
@ hills land log:450:1.2 frog:450:1:-50
A frog on a log.
@ inside hen:300:1.1 pen:600
A hen with a pen.
@ inside bee:560 cup:300:1.3
A bee with some tea!
= Can you rhyme too?
# Frog Goes Up | day | hills land frog:320:1.4 balloon:660:.9
@ hills land frog:450
Frog can hop.
@ hills land frog:300 balloon:640:.65
Hop, hop, hop.
@ hills land frog:450 balloon:450:.42:-170
Hop on top!
@ hills land balloon:450:.75
Oh no! Stop!
@ hills land frog!:450
POP! POP! POP!
@ hills land puddle:450:1.6 frog:450
Frog goes flop.
= Hop, pop, flop.
# Fox Has a Box | wood | hills land fox:300:1.4 box:640:1.5
@ hills land fox:450
Fox has a box.
@ hills land fox:250 box:600:1.3
What is in the box?
@ hills land fox:250 clock:600:.8
A clock is in the box!
@ hills land fox:250 rock:600:1.2
A rock is in the box!
@ hills land fox!:250 croc:600:1.1
A CROC is in the box!
@ hills land croc:250 box:640:1.1
Run, Fox! Lock the box!
= Tick, tock, croc.
# Too Many in the Boat | dawn | sea boat:450:1.5 sheep:690:.9
@ sea boat:450
Here is a boat.
@ sea boat:450 sheep:250
A sheep is in the boat.
@ sea boat:480 cow:200
A cow is there now.
@ sea boat:480 pig:180 
A pig! It is big.
@ sea boat:450:.8:40 cow:200 pig:700
Too many! Oh no! Down we go!
@ sea sheep:200 cow:450 pig:700
Swim, swim, swim!
= Next time, a big ship.
# My Hat, Your Hat | sand | hills land hat:300:1.4 monkey:600:1.4
@ hills land girl:300 hat:600
This is my hat.
@ hills land girl:250 cat:620:1.1
That is a cat.
@ hills land cat:450:1.1 hat:650
The cat sat. On my hat!
@ hills land girl#:250 hat:560 cat:720:1.1
Now it is flat.
@ hills land girl:250 bat:620
What is that? A bat!
@ hills land cat:250 bat:460 girl:680
A bat, a cat and a flat, flat hat.
= Fancy that!
# Snail on a Train | teal | hills land train:570:.62 snail:450:.7:-112
@ hills land snail:450:1.4
Snail is slow.
@ hills land snail:200:.6 train:690:.45
Snail sees a train.
@ hills land rain train:570:.6
Snail is on the train in the rain.
@ mountains land train:570:.6
Snail goes to Spain!
@ sun:640 sea palm:680 snail:300:1.4
Sun! No rain in Spain.
@ sun:640 land snail:300:1.4 bed:640:.6
Snail will not go home again.
= What a snail!
# Bug on a Rug | room | inside bug:450:2 cup:710
@ inside bug:450:1.4
A bug on a rug.
@ inside bug:300:1.4 cup:600:1.4
The bug has a mug.
@ inside bug:300:1.4 bug:600:1.4
Two bugs on a rug.
@ inside bug:330:1.4 bug:560:1.4 heart:450:.5:-160
The bugs have a hug.
@ inside bug:250:1.2 bug:450:1.2 bug:650:1.2
Three bugs, one rug.
@ inside bug:150 bug:300 bug:450 bug:600 bug:750
Snug as a bug in a rug!
= Bug hug!
# Bear Has a Pear | wood | forest land bear:300:1.5 pear:640:1.8
@ forest land bear:300 pear:560
Bear has a pear.
@ forest land bear:250 pear:430 bunny:640
Bunny wants the pear.
@ forest land bear#:300 bunny(:600
No! says Bear. I do not share!
@ forest land bear:300 bunny:600 apple:450:.9
Bunny has an apple there.
@ forest land bear(:300 bunny:600
Bear has no pear. It is not fair!
@ forest land bear:300 bunny:600 heart:450:.5:-150
Here, Bear, says Bunny. We can share.
= Share, Bear.
# Ten Fat Hens | day | hills land hen:240:1.4 hen:450:1.4 hen:660:1.4
@ hills land hen:300 hen:560
One hen. Two hens.
@ hills land hen:200 hen:380 hen:560 hen:740
Three hens. Four hens.
@ hills land hen:250 hen:560 egg:400:.7
Five hens sit. Six hens sing.
@ hills land hen:250 tree:600 hen:600:.7:-120
Seven hens do a silly thing.
@ hills land hen:200 hen:450 hen:700 clouds
Eight hens fly. Nine hens run.
@ sun:640 hills land hen:250 hen:450 hen:650
Ten fat hens sleep in the sun.
= Cluck, cluck, good night.
# The King Can Sing | dusk | inside ruler:450:1.6 notes:250:1:-60
@ inside ruler:450
This is the king.
@ inside ruler:300 notes:600
The king can sing. La, la, la!
@ inside window:640 ruler!:300
The windows shake. Ping! Ping! Ping!
@ inside queen#:450
Stop! says the queen. Please do not sing!
@ inside queen:300 violin:640
Here is a thing. It has a string.
@ inside ruler:330 violin:600 notes:640:.8:-140
Ding, ding, ding! goes the happy king.
= Ding!
`),
];
