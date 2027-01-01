# Who Teaches a Chinese Robot Its Second Job?

*Oropis · December 31, 2026*

For the first three steps of [Unitree’s four-step guide to training a robot](https://github.com/unitreerobotics/unitree_rl_gym), you can dispense with what I would have thought was a fairly essential piece of equipment.

The robot.

Say you want to teach a G1 to walk. You start out in a simulator, where you reward a virtual G1 for doing the things you want it to do. Having trained it, you watch it walk. Then you try it out in a second simulator, on the entirely reasonable grounds that what you’ve succeeded in teaching your robot thus far may be how to walk in the first simulator. Only at the fourth and final step do you need an actual robot.

It was in contemplating this last step that I discovered I knew the price of the wrong robot.

Unitree will [sell you a G1 for $13,500](https://shop.unitree.com/products/unitree-g1), before shipping and taxes. Scroll down the [specification sheet](https://www.unitree.com/g1/), however, and you’ll come across two entries that are considerably more interesting in combination than either is in isolation. Both the G1 and the G1 EDU can receive software updates from Unitree. Only the EDU supports what the company calls “Secondary Development”, i.e. the ability to do some programming of your own.

The price of the G1 EDU? “Contact sales”.

There are other differences between the two machines, including how much they can lift, so you can’t isolate the price Unitree puts on programmability. What you can do, though, is distinguish between two propositions that sound an awful lot alike when someone is trying to sell you a general-purpose robot. The manufacturer can teach your robot to do something new. You can teach your robot to do something new.

On Tuesday, China put into effect a set of [export controls on legged robots](https://www.mofcom.gov.cn/zfxxgk/fdzdgknr/ztfl/dwmygl/art/2026/art_a8fb7b62c45a4b3eab4c7c5f89328ff0.html) that make the distinction particularly interesting. I think Unitree has quite a bit to gain from letting other people program its robots. Its problem is what else those people learn to program in the process.

Before getting to China, though, I want to go to France.

## The Night Shift

Repack-S makes seals in the town of Cuisery. One of the less appealing jobs at Repack-S involved putting a part into a machine that would take three minutes to measure it, at which point the inspector would take the part out and put another one in. There was enough of this work to keep an inspector next to the machine for days at a time.

Repack-S wanted a robot to load the machine overnight. Then something happened that merited all of one sentence in [Universal Robots’ account of the installation](https://www.universal-robots.com/case-stories/repack-s-via-isycod/).

> During its site visit, Isycod identified a second task that could be managed in a complementary manner by the same cobot.

Isycod was the company Repack-S had brought in to automate the inspection station. Someone from Isycod, in the course of looking around the factory, had found a job for the night shift’s robot on the day shift. Two day shifts, actually. For sixteen hours a day the same arm could load and unload a lathe.

I particularly like the solution Isycod came up with for getting the robot from one machine to the other. They put it on a mobile platform and had a technician move it.

The rest of the installation involved interchangeable jaws, two custom-built magazines to hold the parts, and a steel rod for opening machine doors. Isycod also taught Repack-S’s technicians how to program and maintain the arm, which is handy should one of them happen to notice a third job.

Now consider how you might have gone about selling Repack-S a humanoid. One fairly obvious place to start would have been the expense of building all of those contraptions to accommodate an arm bolted to a cart. A humanoid could, in theory, walk over to the lathe, open the door with its hand and pick up the parts the same way the machinist did.

How much, though, would you have been willing to pay for the walking?

I’d guess very little. The relevant comparison is the cost of having somebody wheel an arm across the factory a couple of times a day. Getting rid of the expense of designing and building a new magazine for each new type of work, on the other hand, might be worth quite a lot.

## The Price of a Second Job

Suppose you’re considering buying a $20,000 robot. Over the life of the machine you expect to save $30,000 on inspection, after accounting for running costs. Getting the robot to do the work reliably, however, will cost $12,000 up front. These are made-up numbers, all in today’s dollars.

You’re $2,000 in the hole. You pass.

Now suppose the fellow who came to look at your inspection station wanders over to the lathe. There’s another $8,000 in savings to be had there, and setting up the lathe will cost $3,000 whether or not you automate inspection. The shifts don’t overlap, and we’ll assume the $8,000 accounts for the extra wear on the arm and the trouble of moving it.

You’re now $3,000 ahead. You buy the robot.

What’s interesting about the second job is how lousy a business it would have been for the robot manufacturer on a standalone basis. The most you could have paid for a robot to tend the lathe was $5,000. And yet it was the lathe that sold a $20,000 robot.

This is why I think a manufacturer ought to be quite enthusiastic about the prospect of some third party making money teaching its robots new tricks, even if the manufacturer never sees a penny of that revenue. In this example the manufacturer gets the entire $20,000 order because somebody else figured out how to get by with one robot.

There is, however, a catch. What does our enterprising engineer do on his next factory visit?

## The Second Robot

Suppose the factory down the road has the same two machines, running the same shifts. Our engineer has the drawings for the magazines, the programs for the arm and a customer willing to vouch for the fact that the whole thing works.

He also has a quote from a competing robot manufacturer for $16,000.

If it costs $12,000 to redo the engineering and testing for the cheaper arm, the original manufacturer can be quite pleased with itself. Our engineer will recommend spending $4,000 more on an arm in order to save $12,000 on engineering. Every hour the engineer has put into making the original arm useful is, to the extent he’d have to do the work all over again, a small contribution to the manufacturer’s pricing power.

What if the engineer has ten orders lined up?

If the $12,000 is a one-time expense, our engineer can save $40,000 on hardware for an outlay of $12,000. If he has to spend it at every factory to switch suppliers, he’ll happily keep buying the expensive arm. What matters is how much of the work of switching he can reuse. A change to the way the new arm picks up a seal might go out to ten factories in an afternoon. If the new arm fouls the door of the lathe and every lathe is mounted a little differently, our engineer is going to be spending a lot of time in his car.

The robot manufacturer wants it to be easy to teach one robot ten jobs. The company doing the teaching would also like it to be easy to teach ten different robots one job. I suspect a good deal of the money in robotics will be made in the gap between the two.

## China’s List

Last July, in [*Who’s Afraid of Chinese Models?*](https://stratechery.com/2026/whos-afraid-of-chinese-models/), Ben Thompson made the case that China had an obvious economic interest in making AI widely available. The cheaper intelligence got, the more valuable the things China was particularly good at making would become. Xi Jinping, for his part, [made the case for open source](https://english.www.gov.cn/news/202607/17/content_WS6a5a1172c6d00ca5f9a0c46b.html) in Shanghai in the very passage of his speech in which he described AI’s move into the physical world.

Where, exactly, does the physical world start?

[Announcement No. 63](https://www.mofcom.gov.cn/zfxxgk/fdzdgknr/ztfl/dwmygl/art/2026/art_a8fb7b62c45a4b3eab4c7c5f89328ff0.html), issued on November 30 and effective December 29, has a rather curious answer. The entry for complete machines specifies, among other things, how much certain robots weigh, how fast they run and how high an obstacle they can climb. It explicitly excludes one- and two-legged robots that can’t be assembled into a machine covered by that entry.

A few paragraphs later the number of legs ceases to matter. The entry for software covers, among other things, simulators and data collection and model training systems specially designed for legged robots of *all* types. Indeed, the [Beijing municipal government’s guidance to exporters](https://www.beijing.gov.cn/fuwu/lqfw/gggs/202612/t20261202_4962373.html) goes out of its way to flag the possibility that a robot’s software may be covered even where the robot itself is exempt from the hardware provision.

A Chinese company, in other words, could need an export licence to send you the proprietary simulator in which you teach a humanoid to walk, even if it can ship you the humanoid itself without one under these rules.

There are two qualifications worth making here. First, [China’s Ministry of Commerce](https://english.mofcom.gov.cn/News/SpokesmansRemarks/art/2026/art_8d1240fdfc29472fbb6745a63ffeaee5.html) cites military applications, including reconnaissance and bomb disposal, and says it will approve applications that meet its requirements. Second, [the general rules](https://exportcontrol.mofcom.gov.cn/article/cjwt/202605/1271.html) exempt software that meets China’s definition of being in the public domain. You can still go to GitHub and read Unitree’s walking tutorial. You can even [download Unitree’s demonstrations of a G1 making toast](https://huggingface.co/datasets/unitreerobotics/G1_Dex3_ToastedBread_Dataset).

It’s the prospective customer for a proprietary system I’m interested in. If I’m an integrator deciding which tools to spend the next five years getting good at, I have to consider the possibility that my next customer, in a different country and a different business, will have a harder time getting access to those tools than my current customer did. I can start looking for alternatives well before anybody turns down a licence application.

As it happens, one of the companies with an interest in providing an alternative has already taught a Chinese robot a second job.

## Nvidia’s Hand

[Nvidia published the results of an experiment](https://github.com/NVIDIA/Isaac-GR00T/blob/main/examples/GR00TWholeBodyControl/README.md) in which a Unitree G1 walked up to a table and picked something up. The robot succeeded 159 times in 216 attempts, including the occasions on which it fumbled the object and managed to recover on its own.

For the second job Nvidia had the G1 pick up a soda can, turn towards a bin, step on the pedal and drop the can in. Nvidia trained a separate controller for this task using about 150 demonstrations. The robot got the can in the bin eight times in twelve tries. I wouldn’t read much into the percentage given the sample size, although I would dearly love to know what fraction of the world’s pedal bins would open with precisely the same manoeuvre.

My favourite part of the write-up is a note at the bottom about the first job. Nvidia designed its own gripper.

It would be convenient, particularly for the purposes of writing an article about the robotics business, if one could allocate the hand to Unitree and the intelligence to Nvidia. Unfortunately for me, the intelligence company went ahead and built part of the hand.

Nvidia does, however, have one conspicuous advantage over the fellow who designed the magazines in Cuisery. It can make money on a great many attempts to solve the same problem. Nvidia [sells computers](https://blogs.nvidia.com/blog/three-computers-robotics/) for training models, running simulations and operating the robot itself. Its open-source [Isaac Lab](https://isaac-sim.github.io/IsaacLab/v2.3.2/index.html) includes virtual versions of machines from Unitree, Boston Dynamics and ANYbotics, among others. A developer can change suppliers and keep a good deal of what she’s learned about training robots, even if she has to go back to the drawing board on the gripper.

To go back to Thompson’s argument, Unitree has every reason to want the software used to train robots to be widely available and cheap. What’s easy to miss is that, from Nvidia’s perspective, the robot is also a complement. Nvidia would be perfectly happy for a dozen manufacturers to compete away the margin on a humanoid, provided each one came with an excellent set of instructions for training it on Nvidia GPUs.

Here, then, is the commercial risk for China. To the extent that the new rules make overseas developers wary of committing to Chinese training tools, those developers have an incentive to get good at using somebody else’s. And that somebody else has every incentive to make it easier to switch robot suppliers.

## Contact Sales

There’s a fairly compelling counterargument to all of this. Of all the robots Nvidia could have picked to teach people how to use its software, it picked Unitree’s.

Consider what a competitor offering a cheaper humanoid has to tell a prospective buyer who’s just read Nvidia’s write-up. Yes, the new machine costs less. As for whether the controller works, how many fresh demonstrations it might take, which objects the gripper will drop and whether the thing can open a bin with its foot, well, somebody’s going to have to find out.

Nvidia has already paid to find out quite a bit about the G1. What’s more, it’s published the results for the benefit of the next person considering buying one.

Then there’s the engineer who’s spent a fortnight getting a virtual G1 to walk. By the time she gets to step four of Unitree’s tutorial, whose sales department is she going to contact?

This is why, if I were running Unitree, I’d be delighted to discover that an engineer I’d never heard of, working for a customer I’d never met, had used a free piece of American software to teach one of my robots its second job.

I’d be considerably less delighted to discover how cheaply she could teach the very same job to a competitor’s robot.
