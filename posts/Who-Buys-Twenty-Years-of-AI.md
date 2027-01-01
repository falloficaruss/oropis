# Who Buys Twenty Years of AI?

*Oropis · January 1, 2027*

Amazon has a checkout time for GPUs.

If you [reserve a standard block of GPU instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-blocks.html) from Amazon Web Services, the reservation ends at 11:30 in the morning, UTC. At eleven, Amazon starts shutting down any of your instances that are still running. Amazon [accounts for the missing half hour](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-blocks-how.html). It cleans up after you for the next customer.

You can make one of these reservations for as little as a day. That’s about how long I’d like to commit to a new idea for an AI product. By eleven tomorrow morning I might have discovered what a terrible idea it was.

On Wednesday, [NRG Energy announced](https://www.sec.gov/Archives/edgar/data/1013871/000110465926141492/tm2632852d1_ex99-1.htm) that it had found a customer willing to support fifteen years of earnings from a power plant it plans to build near Donie, Texas. On Thursday, [Xcel Energy disclosed](https://www.sec.gov/Archives/edgar/data/72903/000007290326000195/xel-20261230.htm) that it had signed a twenty-year agreement to supply electricity to a data centre.

Neither company named its customer. I have no idea whether Amazon is involved in either deal. What interests me is how much more certain someone in the middle of this transaction appears to be about my idea than I am.

Amazon, of course, can afford to be quite pessimistic about my idea. It has the email address of the next person who wants to try one.

## When the Bill Starts

Near the end of [NRG’s August earnings call](https://investors.nrg.com/static-files/3ad62b4e-78cc-4fa1-879c-545b141cc993#page=19), an analyst asked what would happen as the data centre gradually filled up. Would the customer’s capacity payment increase in stages along with it? Bruce Chung, the chief financial officer, needed six words to answer.

> It switches on immediately upon COD.

COD is the commercial operation date of the power plant. You can appreciate the importance of specifying *whose* opening day we’re talking about.

NRG [signed the agreement on December 29](https://www.sec.gov/Archives/edgar/data/1013871/000110465926141492/tm2632852d1_8k.htm) with a large, investment-grade cloud and AI company. NRG [expects to spend](https://www.sec.gov/Archives/edgar/data/1013871/000110465926141492/tm2632852d1_ex99-1.htm) about $3.2 billion on two natural gas units with a combined capacity of 1,200 megawatts. The data centre would need roughly 1,000 megawatts, with the other 200 available to the Texas grid. NRG is targeting late 2029 for the first unit and early 2030 for full contracted capacity. Permits, construction and local tax agreements are among the things that could still upset that schedule.

The reason to go digging through a five-month-old earnings call is that NRG’s December filing specifically directs readers there for the payment structure. The [sixth slide of the presentation](https://investors.nrg.com/static-files/166760ef-79e6-4985-b776-09660ed84ae9#page=6) divides the customer’s bill in two. One payment covers gas and the expense of operating the plant. The other compensates NRG for making capacity available, allowing it to recover its investment and earn a return.

NRG reckoned that the second payment would support about 95% of the project’s free cash flow over the term, independent of how busy the data centre was. That percentage tells us quite a bit about the security of NRG’s expected income. It tells us very little about the size of the customer’s gas bill.

Suppose the first machines arrive six months late. Provided NRG has met its obligations, the customer could spend those six months paying to keep a socket open for a machine it doesn’t have.

I suspect most people contemplating that prospect would want a very good deal on the electricity. I’d be equally interested in the price I could get for computing once the machines arrived, particularly from my least attractive customer.

## A Very Bad Price

Consider an imaginary operator that pays $40 million a year to reserve power. At 800,000 megawatt-hours of annual consumption, the capacity charge works out to $50 per megawatt-hour. If the operator loses a customer and consumption falls by half, that figure doubles to $100. The operator still has to pay for the energy it uses. None of these figures comes from either company’s agreement.

Along comes a prospective customer with a thoroughly unimpressive offer. Once you’ve paid for the extra electricity and every other expense of doing the work, including wear on the machines, you have $30 left for each megawatt-hour you use. Even at the original, optimistic estimate of how busy you’d be, this customer would have fallen $20 short of covering its share of the capacity payment.

I’d take the order.

If the machines would otherwise sit idle and the customer can use the spare 400,000 megawatt-hours, that’s $12 million towards a bill I owe in any event. I would, however, be very reluctant to give this customer a five-year reservation. And I certainly wouldn’t build another facility on its behalf.

There are three quite different prices here. There’s the price at which I’ll run a job tonight, the price at which I’ll promise you the machines next year and the price at which I’ll build you another data centre. A sudden collapse in the first could tell you that the industry built too much capacity. It could also tell you that someone finally figured out how to sell the last few hours of the night.

Imagine two operators bidding for power in the same town. Both have an excellent customer for the first half of the facility. One of them also has a collection of decidedly mediocre customers willing to come and go at short notice. In our example the second operator can afford to bid as much as $12 million more a year for exactly the same power, provided that spare demand persists and everything else is equal.

What I find delightful about this is that the customers who make the difference are the very ones you’d turn down if they came to you first.

## How Far Away Is the Next Customer?

You might reasonably object that a company as large as Google can find plenty of uses for a data centre without going to the trouble of acquiring a single additional customer. Indeed, when Xcel [announced a separate deal with Google](https://investors.xcelenergy.com/news-events/news-releases/news-details/2026/Xcel-Energy-to-Power-New-Google-Data-Center-in-Minnesota/default.aspx) in February 2026, it said the proposed Minnesota facility would support Search, YouTube, Maps and Workspace. A company can aggregate demand inside its own walls.

I’d go further. A particularly valuable customer for an AI data centre might be another division of the company that owns it, with a backlog of videos to process and no particular preference for Tuesday over Sunday. The catch is figuring out which of those jobs could actually run on the machines you have available, where you have them available.

Take an application in Mumbai that uses one of OpenAI’s models through Amazon Bedrock. Amazon [describes how its India routing option works](https://aws.amazon.com/blogs/machine-learning/introducing-openai-models-on-amazon-bedrock-for-in-country-inferencing-in-india/). A request sent to Mumbai can be handled in Hyderabad if there’s capacity there. The developer can get the benefit of two locations without having to book space in either one.

How much is that customer worth to the owner of an empty computer in Texas?

Under that particular arrangement, nothing. Amazon has promised to keep the processing in India. The same service that makes a computer hundreds of kilometres away in Hyderabad useful to our developer makes one in Donie entirely irrelevant.

That’s why I’d like to know the second-best use of a particular building. A company can have a very long list of customers and still have a surprisingly short list of replacements for the one that leaves.

## Nvidia Takes What’s Left

There’s another way to compete with Amazon. Find somebody who’ll agree to be the next customer before you’ve even signed up the first one.

In September 2025, [CoreWeave disclosed an arrangement with Nvidia](https://www.sec.gov/Archives/edgar/data/1769628/000176962825000047/crwv-20250909.htm) under which the chipmaker committed to buy the computing capacity left unsold under that agreement through April 13, 2032. The order had an initial value of $6.3 billion, with delivery and availability requirements and provisions for termination. Nvidia was both a supplier to CoreWeave and a shareholder.

One can have a lively argument about how much comfort to take from a customer whose own business depends on the appetite for the very machines in question. What’s fascinating is that CoreWeave managed to buy, for a specified period, some of the protection Amazon gets from having so many potential customers. Nvidia gets to sell the chips and, in some circumstances, buy back time on them.

CoreWeave can also get customers to commit for quite a long time themselves. In April 2026 it [announced a roughly $21 billion expansion of its agreement with Meta](https://investors.coreweave.com/news/news-details/2026/CoreWeave-and-Meta-Announce-21-Billion-Expanded-AI-Infrastructure-Agreement/) for dedicated capacity through December 2032. A day later it [announced a multiyear deal with Anthropic](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Announces-Multi-Year-Agreement-With-Anthropic/).

There’s a perfectly good case for preferring a contractual obligation from a creditworthy buyer to my hypothetical queue of bargain hunters. The day you most need that queue is the day everyone else has spare machines too. Imagine how attractive my $30 customer looks once five competitors start bidding for its business.

What happens in 2033, though? By then, on NRG’s timetable, the plant in Donie will be only a few years into its fifteen-year earnings period. These are unrelated projects. The point of putting the dates next to one another is how much of a power plant’s economic life can still lie ahead at the end of what looks, from the perspective of an AI company, like an extraordinarily long contract.

## Twenty Years of What?

Xcel managed to describe its December deal in [three sentences](https://www.sec.gov/Archives/edgar/data/72903/000007290326000195/xel-20261230.htm). The first gives us the twenty years, roughly $8 billion of incremental capital investment and some 4,400 megawatts of new generation. Xcel would own 3,000 megawatts and contract for the other 1,400. The filing leaves the data centre’s actual power demand unspecified. It doesn’t even say what the computers will do.

The second sentence assigns the incremental costs of serving the site to the customer for the duration of the agreement, with credit protections. The third says Xcel expects to seek regulatory approval for both the agreement and the associated generation in 2027.

If I paid an electricity bill in the affected service area, I’d take a keen interest in the distance between the second sentence and the third. Suppose the customer leaves in year seven. How much would the utility still be owed, who would be obliged to pay it and how much would the equipment be worth to the remaining customers? Xcel hasn’t supplied enough detail to do that arithmetic. NRG, for its part, described [a guarantee from an investment-grade parent](https://investors.nrg.com/static-files/3ad62b4e-78cc-4fa1-879c-545b141cc993#page=4) in August and [flagged termination rights](https://www.sec.gov/Archives/edgar/data/1013871/000110465926141492/tm2632852d1_8k.htm) in December. The parent can be good for every penny its subsidiary owes and you still need to know how much the subsidiary owes if it walks away.

For all the uncertainty about what happens if a buyer goes away, I think there’s a more interesting possibility. The buyer could stay for the entire twenty years and change practically everything about the business that persuaded it to sign in the first place. I’d be willing to pay more for a site where I could do that, even if I had the same forecast for AI demand as the bidder sitting next to me.

Part of what I’m buying from Amazon, then, is the freedom to change my mind about the entire venture tomorrow morning. Amazon can afford to sell me that freedom because it gets to change its mind about whom to serve.

At eleven tomorrow morning Amazon will start clearing out my machines. It has budgeted half an hour for that part of the job.

The expensive part is having somebody ready at half past.
