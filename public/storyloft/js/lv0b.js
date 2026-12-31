/** Pre-A1, first words: Where Is It?, First Facts, Little Monster. */
import { series } from './levels.js';
const L = { level: 'Pre-A1', age: '3–5' };

export const lv0b = [
...series({ ...L, id: 'where', name: 'Where Is It?' }, `
# Where Is Owl? | night | stars moon:650 forest land owl:450:2.4
@ stars moon:640 forest land
It is night. Where is Owl?
@ stars forest land tree:450 cat:680
Is Owl under the tree? No. It is a cat.
@ stars land house:450 mouse:720
Is Owl in the house? No. It is a mouse.
@ stars land rock:450:1.4 frog:690
Is Owl on the rock? No. It is a frog.
@ stars land tree:450:1.2 owl:480:.9:-150
Look up! Who is there?
@ stars moon:640 land owl:450:1.9
Twit-twoo! It is Owl.
= Twit-twoo!
# Where Is My Sock? | room | inside sock:450:2.4
@ inside sock:300 boy(:600
One sock. Where is my sock?
@ inside boy:250 bed:600
Not under the bed.
@ inside boy:250 box:600:1.3
Not in the box.
@ inside boy:250 plant:600
Not behind the plant.
@ inside dog:600:1.2 boy#:250
Dog! What is in your bed?
@ inside sock:100:.7 sock:200:.7 sock:300:.7 sock:400:.7 sock:500:.7 sock:150:.7:-110 sock:250:.7:-110 sock:350:.7:-110 sock:450:.7:-110 sock:550:.7:-110 sock:50:.7:-110 dog:760:.8
My sock! And ten more socks!
= Oh, Dog!
# Where Is Baby Bear? | wood | forest land bear:300:1.8 bear:640:.9
@ forest land bear!:450:1.2
Baby Bear! Where are you?
@ forest land bear:250 cave:640:.8 bat:640:.5:-120
In the cave? No, that is a bat.
@ sea bear:250 fish:640
In the river? No, that is a fish.
@ hills land bear:250 bee:640
In the flowers? No, that is a bee!
@ hills land bear!:250 bee:450 bee:600:.8 bee:740
Run, Mummy Bear, run!
@ forest land bear:300:1.2 bear:620:.6
Boo! Here I am!
= I love you, Baby Bear.
# Where Is the Moon? | dusk | stars moon:450:2.5 hills land
@ clouds land girl:450
Where is the moon tonight?
@ clouds land girl:250 tree:600
Is it in the tree?
@ clouds land girl:200 house:560
Is it behind the house?
@ clouds sea girl:200 fish:600
Is it in the sea?
@ clouds land girl(:450
I can not see it.
@ stars moon:600:1.8 land girl:250
Go away, cloud! Hello, Moon!
= Hello, Moon!
# Who Is Hiding in the Egg? | day | hills land egg:450:2.6
@ hills land egg:450:1.4
An egg! Who is in it?
@ hills land egg:300 hen:600
A hen? No, too big.
@ hills land egg:250 snake:600
A snake? Oh no!
@ hills land egg:250 penguin:600
A penguin? No, too hot.
@ hills land egg:450:1.5
Crack! Crack! Crack!
@ hills land dino:450:1.1
A baby dinosaur! Hello!
= Roar! (A small roar.)
# Whose Tail? | wood | forest land fox:450:1.8
@ forest land rock:450:1.6
I see a tail. It is long.
@ forest land mouse:450:1.3
It is a mouse!
@ forest land tree:450:1.3
I see a tail. It is orange.
@ forest land fox:450:1.1
It is a fox!
@ sea waves
I see a tail. It is BIG.
@ sea whale:450:1.1
It is a whale!
= Do you have a tail?
# Teddy, Where Are You? | rose | inside bear:450:1.7 bed:450:.1
@ inside bed:450 girl(:200
Where is Teddy?
@ road bus:450:.9 girl:150
Is Teddy on the bus?
@ inside board:500:.8 girl:200
Is Teddy at school?
@ inside shelves girl:300
Is Teddy in the shop?
@ inside bag:560:1.8 girl:250
What is in my bag?
@ inside girl:300 bear:600:.8 heart:450:.5:-190
Teddy! You were with me!
= Hug!
# Where Is the Pizza? | mars | inside pizza:450:2.4
@ inside desk:450:1.2 pizza:450:.7:-110
A big pizza is on the table.
@ inside desk:450:1.2 girl!:180
Where is the pizza?
@ inside girl:200 cat:600:1.2
Is it you, Cat? No.
@ inside girl:200 dog:600:1.2
Is it you, Dog? No.
@ inside girl:200 mouse:600:1.2
Is it you, Mouse? No.
@ inside old:450 pizza:680:.6
Oh! It is Grandpa!
= Sorry! Yum!
# Up and Down | teal | hills land ladder:450:1.4 cat:620
@ hills land stairs:450 boy:200
The boy goes up.
@ hills land bird:250:1:-110 bird:460:1:-230 bird:660:1:-340
The birds go up.
@ clouds hills land balloon:450:.7
The balloon goes up.
@ rain clouds land puddle:450
The rain comes down.
@ wood hills land leaf:300 leaf:560:1:-150
The leaf comes down.
@ night stars moon:450 land bed:450
The sun is down. Good night.
= Up! Down! Up!
# In, On, Under | sand | inside cat:450:1.2:-90 desk:450:1.2
@ inside box:450:1.4 frog:450:.7:-120
Frog is in the box.
@ inside box:450:1.4 frog:450:.9:-110
Frog is on the box.
@ inside desk:450:1.5 frog:450:.5
Frog is under the table.
@ inside plant:450:1.3 frog:600
Frog is next to the plant.
@ inside girl:560 frog:560:.6:-215
Frog is on my head!
@ hills land frog:450:1.2
Out you go, Frog!
= Bye-bye, Frog!
`.replaceAll(' bed:450:.1', '').replace('wood hills land leaf', 'hills land leaf').replace('@ night stars', '@ ~night stars')),
...series({ ...L, id: 'first', name: 'First Facts', kind: 'Non-fiction', category: 'Science' }, `
# A Seed Grows | wood | sun:660 hills land flower:450:2.2
@ land hills pear:450:.22:0
This is a seed. It is small.
@ rain clouds hills land
It drinks the rain.
@ sun:640 hills land leaf:450:.6
It loves the sun. Look! A leaf!
@ sun:640 hills land plant:450
It is a plant.
@ sun:640 hills land plant:300 flower:600
Now it has a flower.
@ sun:640 hills land flower:300 bee:600
A bee comes. Hello, bee!
= Grow, grow, grow!
# Hot and Cold | sand | sun:300 land ice:620:2
@ ~sand sun:640 dunes
The sun is hot.
@ ~ice mountains snow
Snow is cold.
@ inside fire:450:1.5
Fire is hot. Do not touch!
@ inside ice:450:1.6
Ice cream is cold.
@ inside cup:450:1.8
Tea is hot.
@ ~ice snow land penguin:450
Penguins like the cold.
= Are you hot or cold?
# Animal Homes | wood | forest land owl:300:1.7 bear:620:1.4 | Animals
@ ~wood forest land tree:450:1.2 bird:450
A bird has a nest.
@ ~wood forest land cave:450 bear:450:.7
A bear has a cave.
@ ~deep rays bubbles fish:450:1.2
A fish has the sea.
@ hills land bee:450:1.2 flower:680
A bee has a hive.
@ hills land snail:450:1.6
A snail has a house on its back!
@ hills land house:450:1.2 girl:200
And you have a home too.
= Home, sweet home.
# My Body | rose | girl:300:1.6 boy:620:1.6 land
@ inside girl:450:1.1
This is me.
@ inside eye:450:1.3
I see with my eyes.
@ inside radio:450:1.3 notes:640
I hear with my ears.
@ inside tooth:450:1.8
I bite with my teeth.
@ inside runner:450:1.2
I run with my legs.
@ inside heart:450:1.7
My heart goes boom, boom, boom.
= Boom, boom, boom.
# Day and Night | dusk | sun:250 moon:680 hills land
@ ~dawn sun:450 hills land
Good morning, Sun!
@ ~day sun:640 hills land school:450:.8
In the day we go to school.
@ ~dusk sun:640 hills land house:450
The sun goes down.
@ ~night stars moon:640 hills land
Good evening, Moon!
@ ~night stars forest land owl:450:1.5
At night the owl wakes up.
@ ~night stars moon:640 inside bed:450
At night we sleep.
= Good night, day.
# Things That Go | day | road car:300:1.2 bike:650:1.1
@ city road car:450:1.2
A car goes on the road.
@ mountains land train:570:.6
A train goes on the track.
@ sea ship:450
A ship goes on the sea.
@ clouds plane:450
A plane goes in the sky.
@ ~night stars rocket:450:1.2
A rocket goes to space!
@ hills road shoe:320:1.2 shoe:560:1.2
And my feet go too.
= Let us go!
# Baby Animals | dawn | hills land sheep:300:1.5 sheep:640:.8 | Animals
@ hills land cow:300:1.1 cow:640:.6
A cow has a calf.
@ hills land duck:300:1.3 duck:600:.6 duck:740:.6
A duck has ducklings.
@ hills land dog:300:1.2 dog:640:.6
A dog has a puppy.
@ hills land cat:300:1.4 cat:620:.7
A cat has a kitten.
@ hills land lion:300:1.1 lion:620:.6
A lion has a cub.
@ hills land woman:330 baby:600
And we have babies!
= Hello, baby!
# Colours Everywhere | day | balloon:250:.8 balloon:660:.8 clouds land | Science
@ hills land apple:450:1.8
Red is an apple.
@ ~day sun:450:2 hills land
Yellow is the sun.
@ ~wood hills land leaf:450:1.6
Green is a leaf.
@ ~deep sea whale:450:.9
Blue is the sea.
@ hills land carrot
Orange is a pumpkin.
@ hills land umbrella:450:1.2
What colour do you see here?
= I see you!
# Count at the Farm | sand | hills land hen:220:1.2 cow:450:1.4 pig:690:1.2 | Numbers
@ hills land cow:450:1.2
One cow. Moo!
@ hills land pig:300 pig:600
Two pigs. Oink, oink!
@ hills land sheep:200 sheep:450 sheep:700
Three sheep. Baa!
@ hills land duck:150 duck:350 duck:550 duck:750
Four ducks. Quack!
@ hills land hen:120 hen:280 hen:440 hen:600 hen:760
Five hens. Cluck!
@ hills land man:250 tree:600
One farmer. Good morning!
= Moo, oink, baa!
# What Is the Weather? | storm | rain clouds land umbrella:450:1.2
@ ~day sun:450:1.5 hills land
It is sunny.
@ ~storm rain clouds hills land
It is rainy.
@ ~day clouds hills land windmill:450
It is windy.
@ ~ice snow mountains land snowman:450
It is snowy.
@ ~storm clouds hills land house:450
It is cloudy.
@ ~day window:450 inside sunlit:450
What is it like today?
= Look out of the window!
`.replace('carrot', 'pumpkin:450:1.7')),
...series({ ...L, id: 'gub', name: 'Little Monster' }, `
# I Am Happy | teal | hills land monster:450:1.8
@ hills land monster:450
I am Gub. I am a monster.
@ hills land monster:250 sun:640
I am happy.
@ hills land monster(:450
I am sad.
@ hills land monster#:450
I am angry! GRRR!
@ hills land monster!:450
I am surprised! Oh!
@ hills land monster:300 girl:640
How are you?
= Have a good day!
# Gub Eats a House | mars | hills land house:620 monster:270:1.4
@ hills land monster:450
Gub is hungry.
@ hills land monster:250 tree:620
Gub eats a tree. Crunch!
@ road monster:250 car:640
Gub eats a car. Crunch!
@ hills land monster:250 house:640
Gub eats a house. CRUNCH!
@ hills land monster(:450:1.4
Oh, my tummy!
@ inside monster:300 apple:640:1.2
Gub eats an apple. Mmm. Better.
= Apples are good.
# Gub Has a Bath | ice | bubbles inside monster:450:1.7
@ inside monster:450 puddle:680
Gub is dirty.
@ inside monster:300 bubbles
In you go, Gub.
@ inside bubbles monster:450
Wash your hands.
@ inside bubbles monster:450:1.1
Wash your face.
@ inside bubbles monster:450:1.2
Wash your ten big toes.
@ inside monster:450:.8:0:pink
Oh! Gub is PINK!
= Clean and pink!
# Gub Says Please | rose | inside monster:300:1.4 cake:650:1.3
@ inside monster:250 cake:640
I want cake!
@ inside monster#:250 cake:640
GIVE ME CAKE!
@ inside monster:250 girl:640
What do you say, Gub?
@ inside monster:250 girl:640
Cake... please?
@ inside monster:300 cake:600
Here is some cake.
@ inside monster:300 girl:640 heart:470:.5:-170
Thank you!
= Please and thank you.
# Gub Can Count | sand | inside monster:450:1.6 | Numbers
@ inside monster:450
I have one mouth.
@ inside monster:450:1.1
I have two eyes.
@ inside monster:250 apple:480:.7 apple:600:.7 apple:720:.7
I have three apples.
@ inside monster:250 apple:480:.7 apple:640:.7
Yum! Now I have two.
@ inside monster:250 apple:560:.7
Yum! Now I have one.
@ inside monster:450:1.2
Yum! Now I have a big tummy.
= One, two, yum!
# Gub at the Beach | day | sun:660 sea palm:700 monster:300:1.3
@ sun:640 sea palm:700 monster:300
Gub is at the beach.
@ sea land castle:560:.6 monster:200
Gub makes a castle.
@ sea monster!:250 crab:640
A crab! Ouch!
@ sea waves monster!:450
A wave! Splash!
@ sea monster:250 ice:600:1.2
An ice cream. Mmm!
@ ~dusk sun:640 sea monster:300
Bye-bye, sea.
= Sand in my toes!
# Gub Cannot Sleep | night | stars moon:650 bed:330 monster:650:1.2 land
@ ~night inside bed:560 monster:200
Bed time, Gub.
@ ~night inside monster:450
I want some water.
@ ~night inside monster:250 book:600:1.2
I want a story.
@ ~night inside monster!:300 shade:640
What is that? A girl under my bed!
@ ~night inside girl:600 monster:300
Hello! I am Ada. I am scared of monsters.
@ ~night stars moon:640 land girl:560 monster:300
Hello! I am Gub. I am scared of girls!
= Good night, Ada. Good night, Gub.
# Gub's Birthday | rose | inside cake:450:1.8 monster:180:1.1 balloon:740:.7
@ inside monster:450
Today I am five!
@ inside monster:300 balloon:640:.65
A balloon for Gub.
@ inside monster:250 gift:600:1.2
A present for Gub.
@ inside monster:250 cake:600:1.2
A cake for Gub.
@ inside monster:200 bear:450 frog:700
Friends for Gub!
@ inside monster:450 heart:660:.7:-60
Happy birthday, Gub!
= Hip, hip, hooray!
# Sorry! | storm | inside monster(:300:1.4 bug:640:1.5
@ inside monster:250 robot:600
This is my toy robot, says Bim.
@ inside monster:250 robot:600
Can I play? says Gub.
@ inside monster!:450 rubbish:450
Crack! Oh no.
@ inside monster(:250 bunny(:600
Bim is sad. Gub is sad.
@ inside monster:250 bunny:600
Sorry, Bim. I can help.
@ inside monster:200 robot:450 bunny:700
Look! It is OK now.
= Sorry is a good word.
# I Love You, Gub | dusk | stars moon:650 land monster:300:1.6 monster:600:.9
@ hills land monster:300:1.2 monster:600:.6
Mummy, do you love me?
@ hills land monster:300:1.2 monster:600:.6
Yes, Gub.
@ hills land puddle:600 monster:600:.7 monster:300:1.2
Do you love me when I am dirty? Yes, Gub.
@ hills land monster:300:1.2 monster#:600:.7
Do you love me when I am angry? Yes, Gub.
@ hills land monster:300:1.2 monster:600:.7
Do you love me when I eat your shoes?
@ ~night stars moon:640 land monster:330:1.2 monster:560:.7 heart:450:.5:-220
My SHOES? Oh, Gub. Yes.
= Always, Gub.
`),
];
