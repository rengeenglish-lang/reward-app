/** B2+: Night Shift (comics), Big Questions. */
import { series } from './levels.js';
const L = { level: 'B2+', age: '13+' };

export const lv4b = [
...series({ ...L, id: 'nightshift', name: 'Night Shift', comic: 1 }, `
# The Case of the Honest Liar | dim | rain city man:300:1.4:0:grey street:680:.9
@ rain night city man:450:1:0:grey
* The name's Moss. I'm a private detective. It's always raining, and I'm always tired.
@ inside door:600 man:250:1:0:grey
* She walked in at midnight, like bad news with good shoes.
woman> I need you to prove that I'm guilty.
---
@ inside woman:600 man:250:1:0:grey
man> Most people want it the other way round.
woman> I stole a necklace. Nobody believes me.
@ inside woman:450
woman> The police gave me a cup of tea and sent me home.
@ inside man:450:1:0:grey
man> Why confess?
---
@ rain night city shade:600 man:250:1:0:grey
* I asked around. Her brother had been arrested that morning. Same necklace.
@ inside man:300:1:0:grey woman(:600
man> You weren't there, were you? You're lying about being a thief.
woman> He's nineteen. I'm good at prison. He won't be.
---
@ inside man:300:1:0:grey necklace chain:600
* The necklace was glass. The owner had sold the real one in May and wanted the insurance.
man> So nobody stole anything.
@ rain night city woman:300 man:600:1:0:grey
woman> What do I owe you?
man> Next time you lie, do it about something that you want.
= Case closed. Still raining.
# The Man Who Followed Himself | teal | night city man:280:1.3:0:grey man:640:1.3:0:grey
@ inside man:300:1:0:brown man:620:1:0:grey
* Mr Alder wanted someone followed. He slid me a photo.
man> That's you.
@ inside man:450:1:0:brown
man> I wake up tired. There's mud on my shoes. Find out where I go.
---
@ night city man:600:.9:0:brown
* 2 a.m. He leaves his house. His eyes are open, but nobody's home.
@ night city road man:450:.9:0:brown
* He walks for five kilometres.
@ night hills land man:300:.9:0:brown house:600:.7
* He stops outside an empty house, and he knocks.
---
@ night hills land man:300:.9:0:brown house:600:.7
man> It's me. I'm home. I'm sorry I'm late.
@ night hills land man(:450:.9:0:brown
* He waits for an hour, and then he walks back.
---
@ inside man:300:1:0:grey man(:620:1:0:brown
man> Who lived there?
@ inside man(:450:1:0:brown
man> My father. We had a fight. I always meant to go back.
@ night hills land man:300:.9:0:grey man:560:.9:0:brown
* I went with him the next night. He was awake this time. We both knocked.
= Some doors take a while.
# A City with No Clocks | storm | city clock:450:1.4:110
@ night city clock:450:.8
* On Tuesday every clock in the city vanished.
@ inside chief woman#:300 man:600:1:0:grey
woman> Church clocks! Watches! The big one at the station! Who steals TIME, Moss?
@ inside man:450:1:0:grey
man> Someone who's running out of it.
---
@ rain city road man:300:1:0:grey old:620
old> I'm late, or I'm early. It's rather lovely.
@ rain city road man:450:1:0:grey
* People were talking in the street. Nobody was looking at their wrists.
---
@ inside clock:250:.5 clock:450:.6 clock:650:.5
* I found them in a warehouse. Nine thousand of them, all ticking.
@ inside boy:300:1:0:green man:620:1:0:grey
boy> The doctor said that my sister's got until Friday.
@ inside boy(:450:1:0:green
boy> So I thought, if there wasn't a Friday...
---
@ inside man:300:1:0:grey boy:600:1:0:green
* I've got no answer to that. Nobody has.
man> Is she awake now? Then what are you doing here with me?
@ inside girl:300 boy:500:1:0:green
* I returned the clocks on Saturday. I told the chief it'd been a long week.
= She's still arguing with Fridays.
# The Client Was a Cat | dusk | night city cat:450:1.8
@ inside cat:560:1.2 man:250:1:0:grey
* It came in through the window and sat on my files.
man> Office hours are nine to five.
@ inside cat:300:1.2 phone:600
* There was a phone in its collar. Smashed. One number still worked.
@ inside man:450:1:0:grey
man> Fine. Show me.
---
@ rain night city road cat:560:1.1 man:250:.9:0:grey
* I've had worse partners.
@ night city tall:450:1
* Fourth floor. No answer. Three days of post by the door.
---
@ dark inside old(:600 man!:250:1:0:grey
* She'd fallen on Sunday.
old> You took your time.
@ inside cat:450:1.2
* She was talking to the cat.
@ inside old:450
old> I threw him the phone. He's not stupid, you know.
---
@ inside old:300 cat:480 man:680:1:0:grey
old> What do I owe you, Mr Moss?
man> He's already paid.
@ inside mouse:560 man:250:1:0:grey
* It was on my desk the next morning. I've framed the invoice.
= One mouse. Paid in full.
# The Perfect Alibi | mars | inside crowd man:300:1.3:0:red mic:620:1.2
@ inside crowd man:450:1:0:red mic:600
* Rex Vale was singing to two thousand people when his partner's safe was emptied.
@ inside chief woman:300 man:600:1:0:grey
woman> Two thousand witnesses, Moss! It's perfect.
man> Nothing's perfect. That's what's wrong with it.
---
@ inside shelves man:450:1:0:grey
* I listened to the recording of the show eleven times.
@ inside radio:450
* In the third song there's a cough in the front row.
@ inside radio:450
* There's the same cough in the show from the week before.
---
@ inside man:300:1:0:grey man!:620:1:0:red
man> You weren't singing on Friday. You were moving your lips to last week's tape.
@ inside man#:450:1:0:red
man> No one noticed!
@ inside man:450:1:0:grey
man> No. That's what hurt, wasn't it?
---
@ inside man(:300:1:0:red woman:620
man> I sent a machine on stage in my clothes, and they still gave it a standing ovation.
@ rain night city man:450:1:0:grey
* He got four years. He sings in there on Sundays. I hear that he's never been better.
= Live, this time.
# The Informer | night | rain city shade:450:1.5 street:720
@ night rain city street:600 shade:480
* For six years I'd had an informer. A voice on the phone, and never a name.
off> Look in the river, Moss.
@ inside man:450:1:0:grey phone:650
* It was always right. I'd built a career on that voice.
---
@ inside phone:450
off> This is the last one. They know about me.
@ inside man#:450:1:0:grey
man> Who are you? Let me help!
@ night rain city
* The line went dead. I had one clue: a bell, in the background.
---
@ inside desk:450 man:250:1:0:grey
* I knew that bell. I heard it every day.
@ corridor man:300:1:0:grey old:620
* It was the lift in my own building.
man> Mrs Bray? You CLEAN here.
@ corridor old:450
old> People say anything in front of a mop.
---
@ corridor shade:200 shade:350 old:620 man:760:1:0:grey
old> Six years, and you never once asked my name.
man> I'm asking now.
@ inside door:600 man:250:1:0:grey
* She didn't need hiding, in the end. She needed her name on the door.
= MOSS & BRAY, INVESTIGATIONS.
# The Suspect Is Seventeen | rose | inside girl:300:1.4:0:black laptop:640:1.2
@ inside woman:300 man:600:1:0:grey
woman> Someone's put every politician's private messages on the big screen in Central Square.
man> How awful. Are they interesting?
@ inside old:300 girl#:620:1:0:black
old> We found her in the library. She wasn't hiding.
---
@ inside girl#:450:1:0:black
girl> They closed my school to save money. Read message 41.
@ inside phone:450
* "Sell the land to my cousin. Say it's for the budget."
@ inside man:300:1:0:grey girl:600:1:0:black
man> You broke the law.
girl> So did they. Which of us are you arresting?
---
@ inside old:300 man:600:1:0:grey
old> She's a child, Moss.
man> She's a witness. There's a difference in the paperwork.
@ night city crowd
* By morning there were ten thousand people in the square, reading.
---
@ inside girl(:300:1:0:black old:600
girl> Will I go to prison?
old> There'll be a judge. You'll tell the truth, all of it, including the bit that you did wrong.
@ day road school:450
* She got a hundred hours of community service. She's teaching computing. In her own school.
= Message 42: it's open again.
# Moss Takes a Holiday | sand | sun:650 sea man#:300:1.3:0:grey umbrella:640:1.1
@ day sea man#:450:1:0:grey
* Bray made me go. Seven days. No crime. It's horrible.
@ day sea man:300:1:0:grey woman:620:1:0:gold
woman> Ice cream?
man> Who sent you?
@ day sea woman:450:1:0:gold
woman> ...I've got a van.
---
@ day sea man:300:1:0:grey old:620
* Day three. The man at the next table reads the same newspaper every day.
@ inside man:450:1:0:grey
* Not the same KIND. The same ONE. It's from 1998.
@ day sea old:450
old> You're a detective, aren't you?
---
@ dusk sea old(:300 man:620:1:0:grey
old> That's the last one that she brought me. She'd done half of the crossword.
@ inside paper:450
* Seven across was still empty.
---
@ dusk sun:640 sea old:300 man:520:1:0:grey
man> "To go on without stopping." Eight letters.
old> I've never been able to get it.
@ dusk sun:640 sea man:450:1:0:grey
* I had. I'd had it since Tuesday. I told him to try CONTINUE.
= Eight letters.
# The Last Phone Box | ice | snow night city lift door:450:1.4:0:red
@ night snow city door:600 man:250:1:0:grey
* There's one phone box left in this city. It rings every night at 3.15.
@ night snow city old:300 man:600:1:0:grey
old> Perhaps it's a wrong number.
man> For a month?
---
@ night snow city man:450:1:0:grey
man> Hello?
@ night snow city
off> Oh! Is... is Peter there?
@ night snow city man:450:1:0:grey
man> Who's calling?
@ night snow city
off> His mum. He used to ring me from here, after work.
---
@ inside old:300 man:600:1:0:grey
* Peter had been gone for two years. She knew. She just liked hearing it ring.
@ inside man(:450:1:0:grey
* They were going to take the box away on Monday.
---
@ night snow city door:600 boy:250
* We told a few people. That's all we did.
@ night snow city
* Now somebody's always there at 3.15. Nurses. Taxi drivers. Kids who can't sleep.
off> Hello, love. Who's this tonight?
= Bring change.
# The End of the Night Shift | dawn | sun:660 city man:250:1.3:0:grey old:560:1.3
@ night city inside man:300:1:0:grey letter:600
* The letter said: "I killed a man in 1994. You put the wrong person in prison, Detective."
@ inside man(:450:1:0:grey
* It was my first case. I'd been so sure.
---
@ inside old:300 man:600:1:0:grey
old> You could burn it. Nobody else has seen it.
man> You have.
@ inside old:450
old> I only clean here.
@ inside man:450:1:0:grey
man> Get your coat.
---
@ inside man(:300:1:0:grey man:620:1:0:brown
* His name was Joseph Lind. He'd done eleven years. I'd never once looked him up.
man> I was wrong, and it cost you everything. I've come to say it to your face.
@ inside man#:450:1:0:brown
* He didn't forgive me. Why should he?
---
@ inside man:300:1:0:grey woman:450 man:660:1:0:brown
* But I said it again to a judge, on the record, and they cleared his name. It was the only case that I ever solved.
@ dawn sun:640 city man:300:1:0:grey old:520
old> It's stopped raining.
man> Give it a minute.
= Dawn.
`.replaceAll('chief woman', 'woman').replace('necklace chain', 'chain').replace('lift door', 'door')),
...series({ ...L, id: 'bigq', name: 'Big Questions', kind: 'Non-fiction', category: 'Science' }, `
# What Is Time? | dim | stars clock:450:1.4:110
@ night stars hills land clock:450:.9
You've never seen time, and you can't touch it, and yet you probably know what it is to within a minute. Saint Augustine put the problem best, sixteen hundred years ago: if nobody asks me what time is, I know. If I want to explain it to somebody who asks, I don't.
@ day hills:450 clock:250:.6:-60 clock:680:.6
Here's the first surprise. Time doesn't pass at the same speed everywhere. Einstein worked out that gravity slows it down, and we've since measured it with atomic clocks. Your head is ageing very slightly faster than your feet. People who live on mountains are getting old a tiny fraction of a second before the rest of us.
@ night stars satellite:600 earth:250:.6
It isn't just a curiosity. The satellites that tell your phone where you are run fast by about thirty-eight millionths of a second every day compared with clocks on the ground. If engineers didn't correct for it, your map would drift by kilometres within a single day.
@ inside egg:300 rubbish:600
And why does it only go one way? You can break an egg, but you'll never see an egg un-break. Most of the laws of physics would work just as well backwards. The best answer that we've got is about disorder: there are a few ways for an egg to be whole, and countless ways for it to be a mess.
@ inside brain:450
Then there's the time inside your head. A boring lesson crawls, and a holiday flies. But afterwards it's reversed: the dull weeks shrink to nothing, and the holiday seems enormous. It appears that the brain measures the past by how many new memories it made.
@ dusk sun:640 hills land girl:300 boy:480
That suggests a practical trick, whatever time turns out to be. You can't slow the clock, unless you're planning to live beside a black hole. But if you'd like your life to feel longer when you look back at it, walk home by a different street. Learn something badly. Meet someone. Fill it with firsts.
= You're four minutes older.
# Where Is Everybody? | night | stars satellite:300:1.2 planet:660:.7:-120
@ inside man:250 man:430:1:0:grey cup:640
In 1950 the physicist Enrico Fermi was having lunch with friends, and the conversation had turned to flying saucers. According to the story, he was silent for a while. Then he said, "Where is everybody?" They laughed, but he meant it. It's still one of the best questions that anyone has asked over a sandwich.
@ night stars planet:300:.5 planet:620:.7
Think about the numbers. There are at least a hundred billion stars in our galaxy alone, and we now know that planets are common; astronomers have confirmed about six thousand of them. The galaxy is more than ten billion years old. Somebody should've had plenty of time to call.
@ night stars satellite:450
On the 15th of August 1977 a telescope in Ohio picked up a strong signal from space that lasted for seventy-two seconds. An astronomer circled it on the printout and wrote "Wow!" next to it. We've pointed our instruments at that patch of sky many times since. It's never come back.
@ dark stars planet:450:.8
There are plenty of possible explanations, and they aren't all cheerful. Perhaps life is common, but intelligence is rare. Perhaps clever species tend to destroy themselves. Perhaps they're keeping quiet because they know something that we don't. Or perhaps space is just very, very big, and everybody's too far away to hear.
@ night stars satellite:300 notes:620
We've sent a message of our own. Two Voyager spacecraft, launched in 1977, each carry a golden record. On it there are greetings in fifty-five languages, the sound of rain, a kiss, whale song, Bach and Chuck Berry. It'll be tens of thousands of years before either of them passes near another star.
@ night stars hills land girl:300 boy:480
Some people find it lonely to think that there may be nobody else. But turn the question round for a moment. If this small, wet planet really is the only place in the whole galaxy where anybody has ever wondered about anything, then what happens to it, and to us, matters rather more than we've been acting as if it does.
= Wow!
# Is Your Red the Same as My Red? | mars | inside eye:450:1.8:70
@ inside boy:250 apple:450:1.5 girl:680
You and a friend are looking at an apple. "It's red," you say. "Yes," says your friend. But suppose that what your friend sees, inside, is the thing that you would call green. They'd still say "red", because that's the word they learned for apples. How would either of you ever find out?
@ inside eye:300 brain:640:.8
Colour isn't really in the apple. The apple reflects light of certain wavelengths. Your eye has three kinds of cells that react to it, and your brain builds the redness from their signals. In a sense the world outside is dark and silent, and you're colouring it in as you go.
@ inside phone:450:1.1
In 2015 the internet nearly tore itself apart over a photograph of a dress. Millions of people saw blue and black. Millions of others saw white and gold, and each side thought that the other was joking. It was the same picture. Their brains had just made different guesses about the light in the room.
@ day sea hills
Language has a hand in it as well. Turkish has two basic words, mavi and lacivert, where English has only "blue", and Russian does something similar. In experiments, Russian speakers were slightly quicker than English speakers at telling the two blues apart. The words don't change your eyes. They may change what you bother to notice.
@ hills land bee:300 flower:560:1.3 snake:720
And we're hardly the experts. Bees see ultraviolet patterns on flowers that are completely invisible to us, like landing lights. Some snakes can sense the heat of a mouse. To them, our beautiful world would look like a rather poor photocopy.
@ inside girl:300 boy:560
Philosophers call the private feel of an experience "qualia", and no one has ever worked out how to measure it. You'll never see through another person's eyes. All you can do is ask, "What's it like for you?" and believe the answer. When you think about it, that isn't only true of colours.
= What's it like for you?
# Why Do We Laugh? | sand | inside mic:450:1.3 boy!:240:1.1 girl!:680:1.1
@ inside boy:300 girl:480 man:680
Imagine explaining it to an alien. "When something's funny, we lose control of our breathing, show our teeth and make a noise like a broken engine. We quite enjoy it. We'll pay for it." Laughter is one of the oddest things that human beings do, and every known culture does it.
@ inside man:300 paper:600
You'd assume that it's about jokes. The scientist Robert Provine spent years secretly listening to people in shopping centres, and he found that it mostly isn't. The great majority of laughs came after remarks like "I'll see you later" and "Where have you been?" He also found that we're about thirty times more likely to laugh when we've got company.
@ inside mouse:450:1.5
We're not the only ones, either. Chimpanzees pant with laughter when they play. Rats, if you tickle them, chirp with pleasure, at a pitch that's too high for us to hear, and then they come back and ask for more. Somebody really did spend their career tickling rats, and we should all be grateful.
@ inside brain:300 boy:620
Why can't you tickle yourself, though? Because your brain predicts the result of your own movements and turns the feeling down. There's no surprise. Many jokes seem to work in the same way: the story walks you confidently towards one ending, and then the floor disappears, and you discover that you're safe.
@ inside girl!:250 girl!:450:1:0:gold girl!:650:1:0:blue
It's also catching. In 1962 some girls at a school in Tanganyika, which is now part of Tanzania, began laughing and couldn't stop. It spread to other schools and villages, on and off, for months. It wasn't happy laughter; it was probably caused by stress. But it shows how deeply we're wired to join in.
@ dusk hills land boy!:300 girl!:480 old!:660
So that's one good answer: laughter is a signal. It says, "It's all right. I'm with you. This isn't a real fight." It's much older than words. The next time that you're helpless with laughter and somebody asks you what's so funny, and you can't explain, don't worry. It was never really about the joke.
= You had to be there.
# What If We All Disappeared? | wood | forest city tree:680
@ city road car:450
Suppose that at noon tomorrow every human being vanished. There's no disaster, and there are no bodies; we've just gone. What would the planet do without us? Scientists and writers have worked through the question carefully, and the answer begins with a hum that stops. Within hours or days, the lights would go out almost everywhere.
@ deep sea sub:450
Water would be next. Hundreds of pumps work day and night to keep the New York subway dry. Without them the tunnels would begin to flood within a couple of days. In the cities, streets would sink into the rivers underneath, which we'd covered up and forgotten about.
@ hills land dog:300 cat:560 cow:720
Some animals would miss us badly. The rat and the cockroach have done very well out of our rubbish and our heating. Small, silly dogs wouldn't last long. Cats, on the other hand, would hardly notice. Within a few centuries there'd be great herds of cattle again, and wolves would be following them.
@ forest city
We've seen a small version. In 1986 an explosion at the Chernobyl power station forced everyone to leave the area around it. Today trees grow through the school floors, and wolves, elk and wild horses live there. The radiation isn't good for them. But for many species we seem to have been worse.
@ sand dunes statue:450 bottle:700:.6
What would last? Not much that we're proud of. Steel rusts, and glass towers fall. Bronze statues might survive for millions of years, and so might our plastics, in some form. Four faces carved into a granite mountain in America could still be recognisable in several million years, for anyone who happened to be passing.
@ night stars land flag:600 shoe:300
The longest-lasting marks may not be on Earth at all. There's no wind on the Moon, and the footprints there could remain for millions of years. It's a humbling thought experiment, but there's a cheerful side to it. The world doesn't need us to save it. It'd be fine. It's us, and the company that we keep, that need saving.
= The cat would like its dinner.
# Could We Live for Ever? | deep | sea jelly:300:1.4 shark:620:.9
@ inside old:560 cake:300
The longest life that's ever been properly recorded belonged to a Frenchwoman, Jeanne Calment, who died in 1997 at the age of a hundred and twenty-two. She'd met Van Gogh. She took up fencing at eighty-five. Asked what kind of future she expected, she's said to have answered, "A very short one."
@ deep sea shark:450
She was only a beginner. Greenland sharks grow about a centimetre a year in the freezing dark, and scientists think that they can live for at least two hundred and fifty years, and perhaps many more. There may be one swimming about tonight that was already old when the steam engine was invented.
@ deep rays bubbles jelly:450
And there's a jellyfish no bigger than your fingernail that cheats completely. When it's injured or starving, Turritopsis dohrnii can turn its adult body back into its baby form and start again. In principle there's no limit. In practice, somebody usually eats it.
@ inside dna:450
Why do we wear out at all? There's no single switch. Our cells collect damage. The protective ends of our chromosomes get shorter. Old cells that should have died hang around and annoy the others. Evolution doesn't mind much: it cares that you live for long enough to raise children, and after that you're on your own.
@ inside mouse:300 flask:600
Researchers have made worms, flies and mice live considerably longer, and serious money is now being spent on us. But most scientists are after something more modest and more useful, which is not to add years at the end but to add good ones in the middle. The best medicine that we've got is still boring: sleep, friends, vegetables, a walk.
@ dusk sun:640 hills land old:300 girl:480
The ancient Greeks had a story about Tithonus, whose lover asked the gods to let him live for ever. She forgot to ask for him to stay young. It's worth thinking about what you'd do with a thousand years. Would you finally learn the violin? Or would you keep putting it off, since there'd always be tomorrow?
= Start the violin.
# Can Animals Think? | forest wood | forest land bird:300:2:0:black monkey:640:1.4
@ inside horse donkey:300 man:600
In about 1904 all of Berlin was talking about a horse. Clever Hans could add, subtract and tell the time, tapping out the answers with his hoof. Then a psychologist noticed that Hans only got it right when his questioner knew the answer. He was reading tiny movements in people's faces. He couldn't count. But consider what he COULD do.
@ inside bird:300:1.5:0:black hook flask:600
For most of a century scientists were so embarrassed by Hans that they hardly dared to ask what animals think. Then came the birds. In 2002 a crow called Betty was trying to reach some food in a tube, and she'd lost her hook. So she took a straight piece of wire and bent it into a new one. Nobody had taught her.
@ inside monkey:450:1.2 board:700:.5
In Japan a young chimpanzee named Ayumu learned the numbers from one to nine. They'd flash up on a screen for a fraction of a second and then be hidden, and he would touch the places in the right order. University students tried the same test. He was faster than they were, and it wasn't close.
@ deep sea whale:300:.7 fish:640
Dolphins have whistles that work rather like names. They call each other by them, and they answer to their own, even after twenty years apart. An octopus can open a jar and has been known to dislike particular people. Most of its nerve cells aren't in its head. They're in its arms.
@ inside mirror:600 bird:300:1.5
So do they think as we do? That may be the wrong question. We tend to give other species a human exam and mark them down for not being us. A dog that fails to recognise itself in a mirror may be wondering why anybody would use a mirror, when it's perfectly obvious who's there from the smell.
@ hills land dog:300 boy:560
We can't get inside another mind. We can't, strictly speaking, even prove that other people have one; we take it on trust because they behave as if they did. Perhaps that's a reason for being generous. Next time an animal looks at you for a long moment, there may be somebody looking.
= Someone is looking.
# Is It Ever Right to Lie? | rose | inside man:300:1.3 mask:640:1.4 | Other
@ inside woman:300 boy:600
Your grandmother has knitted you a jumper. It's orange, and there's an owl on it. "Do you like it?" she asks. You've got about one second. Whatever comes out of your mouth next is a piece of moral philosophy, and people have been arguing about it for well over two thousand years.
@ inside man:300:1:0:black book:600
The German philosopher Immanuel Kant wouldn't have hesitated: you must never lie, for any reason. He was asked about a murderer who comes to your door and wants to know where your friend is hiding. Even then, said Kant. If everybody lied when it seemed useful, words would stop meaning anything, and then even lies wouldn't work.
@ inside door:600 woman:300
Most people find that hard to accept, and history gives them good reasons. In the Second World War ordinary people hid Jewish families in attics and cellars, and when soldiers knocked they said that there was nobody there. It's very difficult to believe that they ought to have told the truth.
@ inside coins:300 heart:600
Another school of thinkers says that it's the results that count. If a lie does more good than harm, tell it. But who's doing the counting? We're extremely good at persuading ourselves that a lie is for someone else's benefit, when really it's for ours. "I didn't want to upset you" very often means "I didn't want to be there when you got upset."
@ inside baby:300 cake:560
Children usually start telling lies at about the age of three, and psychologists regard it as good news. To lie, you've got to understand that other people don't know everything that you know. It's a sign that your mind is growing. What it grows into is up to you.
@ inside old:300 boy:560:1:0:orange
So, the jumper. "It's the ugliest thing I've ever seen" is true, and it leaves out something that's truer. "I love that you made it for me" is honest, too. There's nearly always a sentence like that, if you'll take more than a second to look for it. Kant would allow it. Your grandmother will probably knit you a hat.
= The owl was a nice touch.
# Do You Really Choose? | storm | road hills land shade:300:1.4 shade:640:1.4
@ inside boy:300 pizza:480 apple:680
Raise your hand. Either hand; it's up to you. Did you do it? Did you decide not to? It certainly feels as though there's somebody in there, at the controls, who could've done the opposite. But where exactly did the decision come from? Did you choose to choose it?
@ inside gears:300 brain:620
Your brain is made of atoms, and atoms obey the laws of physics. In 1814 the mathematician Laplace imagined a mind that knew the position of every particle in the universe. To a mind like that, he said, nothing would be uncertain. The future would be as plain as the past, and that would include your hand.
@ inside clock:450 brain:700:.6
In the 1980s Benjamin Libet asked people to move a finger whenever they felt like it, while he recorded their brains. The brain activity began to build up about a third of a second BEFORE the moment when they reported deciding. Newspapers announced that free will was dead. Later researchers have questioned that; the build-up may be nothing more than background noise.
@ inside coins:450:1.2
Perhaps chance could save us? At the smallest scale the universe does appear to be random. But that's not much comfort. If my arm goes up because of a roll of the dice inside my head, that isn't freedom, either. That's a twitch.
@ road hills boy:300 door:560 door:720
A lot of philosophers think that we've set the bar in the wrong place. You aren't free because your choices come from nowhere. You're free when they come from YOU: from your reasons, your character and the things that you care about, with nobody holding a gun to your head. A choice can have causes and still be yours.
@ dawn hills land girl:450
There's an experiment that you can do at home. Decide that you've got no control over your life, and live like that for a week. Then try the opposite. Some studies have suggested that people behave a little worse after reading that free will's an illusion, though others haven't found it. Either way, it's your turn. Raise your hand.
= Your other hand.
# How Did Words Begin? | dusk | night stars land fire:450:1.4 shade:200 shade:700 | Languages
@ night stars land fire:450 shade:250 shade:650
At some point, somebody said the first word. We'll never know what it was. Writing is only about five thousand years old, and speech leaves no bones. It may have started two hundred thousand years ago, or a great deal earlier. In 1866 the Linguistic Society of Paris got so tired of the guessing that it banned the subject.
@ forest land birds monkey:300 bird:620
The guessers had come up with some wonderful theories, and they've been given wonderful nicknames. There's the Bow-Wow theory: we began by imitating animals. There's Pooh-Pooh, which says that it all started with cries of pain and surprise. According to Yo-He-Ho, it was people grunting together as they moved something heavy.
@ inside girl:250 boy:450 girl:650:1:0:gold
Then, not so long ago, we got to watch. In the late 1970s and 1980s Nicaragua opened its first big schools for deaf children. They'd mostly been alone at home, with a few gestures of their own. The teachers tried to teach them Spanish, without much success. But in the playground, something was happening.
@ inside girl:300 baby:560:.8
The children put their gestures together. Then younger ones arrived, copied it, and made it faster, richer and more regular than what they'd been shown. Within a few years there was a new language with a grammar of its own. No adult had invented it. Give children each other, it seems, and they'll make one.
@ sea city man:250 woman:430 old:640
There are around seven thousand languages today, and nearly half of them are in danger. When the last speaker dies, it isn't only a list of words that goes. It's jokes, lullabies, the names of forty kinds of ice, and a particular way of dividing the world up. Some have come back, though. Hebrew did, and Maori and Welsh are fighting hard.
@ inside book:450:1.2
And here you are, reading marks on a page in what may not even be your first language. Someone thought something, and turned it into ink, and now it's in your head, at no charge, without either of you moving. We do it all day long, and we hardly look up. It's the closest thing to magic that has ever actually worked.
= You're doing it now.
`.replace('horse donkey', 'donkey').replace('hook flask', 'flask').replace('birds monkey', 'monkey').replace('# Can Animals Think? | forest wood |', '# Can Animals Think? | wood |').replace('forest city tree:680', 'city tree:680')),
];
