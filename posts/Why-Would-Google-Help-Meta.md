# Why Would Google Help Meta?

*Oropis · December 29, 2026*

One of the things I learned from reading [Google’s history of the Tensor Processing Unit](https://cloud.google.com/blog/transform/ai-specialized-chips-tpu-history-gen-ai) is that Zak Stone, the founder of the Cloud TPU programme, once had a problem with a microwave oven.

In 2012 Stone co-founded a machine learning startup. His co-founder would buy second-hand gaming GPUs online and assemble servers on their coffee table. If someone turned on the microwave while the GPUs were running, the power went out.

At about the same time, Google was doing some arithmetic of its own. What would happen if hundreds of millions of people spent three minutes a day talking to Google? Jeff Dean recalled that running the speech recognition models Google wanted to use would, by itself, have required roughly as much computing power as the company had installed for everything else.

I like the juxtaposition because the two parties arrived at quite different solutions to much the same problem. Google designed its own chip. Stone, who joined Google in 2016, wanted to make that chip available to people like his former self. By early 2018 you could rent time on a TPU from Google Cloud.

I wonder what Stone would have made of [this report from Reuters on Tuesday](https://www.reuters.com/world/nvidias-grip-ai-market-loosens-huangs-troubles-persist-2026-12-29/). According to a person familiar with the plans, Meta has agreed to lease most of the Google TPU capacity that Crux AI, a joint venture backed by Google and Blackstone, has available for 2027. Google and Crux declined to comment. Meta didn’t respond to Reuters.

The prospective customer in this case designs its own chips, builds its own data centres, and would be delighted to take an advertising dollar away from Google. What caught my attention, though, was that Google helped start a second cloud company, and that company would get the order.

What was wrong with the one Google already had?

## Google’s Best Customer

There is a perfectly good case for Google keeping every TPU it can get its hands on. Suppose Google figures out how to serve a recommendation on YouTube for half of what it costs Meta to serve an equally good recommendation on Instagram. Google could pocket the difference. It could also spend the savings on a more elaborate model that does a better job of figuring out which video you’d like to watch next.

In the latter case the return on a cheaper chip might show up as an increase in advertising revenue. Good luck persuading the person running YouTube to give up that chip in exchange for a modest markup on the cost of making it, particularly if you intend to sell it to Instagram.

There is, however, a fairly important qualification to the argument. Where, exactly, is YouTube going to plug it in?

Imagine that Google can take delivery of 120 racks of TPUs this quarter and has room, power and cooling for 100. Assume for the moment that every one of those 100 racks would earn more running YouTube than it would serving an external customer. How much YouTube revenue does Google give up by selling the other 20?

For this quarter, none. There is a cost to giving up the opportunity to use those racks later, and Google might have been better off ordering fewer in the first place. The point is that the value of the 101st rack to Google depends on when the next building is ready. The value of that same rack to somebody who already has a building can be quite high.

This is a hypothetical, although I was struck by how closely Sundar Pichai’s answer to a question on [Alphabet’s second-quarter earnings call](https://abc.xyz/investor/events/event-details/2026/2026-Q2-Earnings-Call-2026-GgTAq7Is0z/default.aspx) tracked this distinction. Pichai said Google prioritised capacity for its own frontier models. In explaining how Google could also meet demand for infrastructure, he pointed to customers’ data centres and specifically to the project with Blackstone.

There is a further wrinkle. If Google knows somebody else is building the second facility, it can order 120 racks in the first place. The fixed cost of designing a chip, writing its compiler and figuring out how to cool the thing gets spread across a larger number of machines. In that respect the 20 racks destined for an outside customer can help lower the average cost of the 100 Google keeps.

There’s still a bill to pay. As Alphabet CFO Anat Ashkenazi [explained the following quarter](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/default.aspx), Google starts spending cash on inventory once it has the contract. It has to deliver the systems and bill the customer before the cash comes back. What Google gets to dispense with is building a data centre for every system it sells.

## Blackstone’s Customer

When [Blackstone announced the venture in May](https://www.blackstone.com/news/press-releases/blackstone-announces-joint-venture-with-google-to-create-new-tpu-cloud/), it committed $5 billion in equity from funds it managed. Google would supply hardware, software and services. The man Blackstone picked to run the company, Benjamin Treynor Sloss, had spent more than two decades at Google building and operating the infrastructure the new company was going to compete with.

[Crux](https://crux.ai/) says it plans, owns and operates its sites and makes commitments to customers about the performance and availability of the machines inside them. A customer whose training run is going badly at two in the morning has a pretty good reason to care who made that commitment.

Google, meanwhile, has three jobs in this arrangement. You can find all three in two consecutive notes to [Alphabet’s September 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm). In Note 2, Crux accounted for $16.8 billion of Alphabet’s revenue backlog under a multiyear commercial agreement. In Note 3, Alphabet disclosed both a minority stake in Crux and a conditional commitment to provide up to $10 billion in backstops for data centre and energy infrastructure agreements.

The $16.8 billion is business Alphabet has contracted with Crux. We don’t know the price of Meta’s reported lease. And the $10 billion tells you something about what it takes to persuade another party to build a very expensive facility around your proprietary computer. Some of the risk follows the computer out the door.

Why go to all this trouble for a customer Google could presumably have called up itself? Indeed, [Reuters reported back in 2025](https://www.reuters.com/business/meta-signs-over-10-billion-cloud-deal-with-google-source-says-2025-08-21/) that Meta had already struck a six-year deal with Google Cloud.

I think the easiest way to see the attraction for Google is to consider a customer it might actually lose.

## The Second Cloud

Suppose you run a machine learning team and have worked out that moving a particular job from GPUs to TPUs would save $8 million a year. Your engineers reckon it will cost $12 million up front to move the job, tune it, and satisfy themselves that the results are as good. You expect to run it for two years.

These are made-up numbers, and I’m ignoring the cost of capital. You ought to make the move. You’ll come out $4 million ahead.

There is one complication. You can get a firm commitment for the first year. For the second, you reckon there’s an even chance your cloud provider will have capacity available on comparable terms. Otherwise you’ll have to go back to GPUs, which we’ll generously assume costs you nothing to do.

Your expected savings are now $8 million in year one and $4 million in year two. You’ve broken even before accounting for a single thing going wrong with the migration. I’d keep my engineers working on something else.

Now suppose a competing cloud provider can guarantee you the second year on equivalent terms, and the work your engineers did the first year carries over. Suddenly your original provider has a sale. It can thank its competitor.

This is the part of Google’s [October announcement with Oracle](https://cloud.google.com/blog/products/infrastructure/bringing-google-tpus-to-oracle-cloud-infrastructure) I find particularly interesting. The two companies plan to start deploying TPUs on Oracle Cloud Infrastructure this year. Oracle’s pitch is that a company with its records in an Oracle database can run a model close to the data. Fair enough. A company that has yet to decide where to run next year’s model, though, has just acquired a reason to try a TPU on Google Cloud *today*.

Of course, moving a training job between clouds entails moving data, arranging networking and getting the whole thing running again. How much of the original investment actually carries over matters a great deal. Which brings me back to Meta.

## Why Would Meta Help Google?

A week before the Oracle announcement, Google [released TorchTPU as open source](https://cloud.google.com/blog/topics/ai-infrastructure/torchtpu-is-now-open-source-run-native-pytorch-on-tpus). It lets developers run programs written in PyTorch, the machine learning framework [originally developed at Meta](https://engineering.fb.com/2026/06/30/open-source/10-years-of-metas-commitment-to-python/) with the open-source community, on Google’s chips. Google’s partner in building it was the PyTorch team at Meta.

To put this in terms of my example, signing up another cloud company can increase the number of years over which a customer can earn back its $12 million. Meta supplied engineers to help bring down the $12 million cost of switching.

Consider how peculiar a customer this makes Meta. In March 2026 the company [said it had deployed hundreds of thousands](https://about.fb.com/news/2026/03/expanding-metas-custom-silicon-to-power-our-AI-workloads/) of its own Meta Training and Inference Accelerators to run models for ads and organic content. Those chips, incidentally, support PyTorch. And here was Meta helping a rival make a competing chip easier to use, with the fruits of that effort available to everyone else for free.

The nice thing about being Meta is that you can save money on a TPU you never use. In February 2026 [Nvidia announced a partnership with Meta](https://nvidianews.nvidia.com/news/meta-builds-ai-infrastructure-with-nvidia/) that called for millions of Blackwell and Rubin GPUs. Even a small improvement in the price Meta is offered on its next GPU order would be worth pursuing. It helps if the team negotiating that order can credibly move a substantial piece of work to Google. The operative word is *credibly*. A purchasing manager can collect as many competing bids as she likes. At some point somebody on the other side of the table is going to ask her engineers how the last training run went.

Google gets something rather valuable out of that training run as well. Its chip designers have enjoyed the benefit of an extraordinarily demanding customer for a decade. The trouble is that the customer worked down the hall. If a particular piece of Google software didn’t suit a particular piece of Google hardware, somebody at Google could be prevailed upon to change either one.

Try telling the engineers at Instagram to change how they build Instagram.

## The Next Order

The strongest objection to all of this is that the numbers in my first example could easily be reversed. If Google has 120 places to put racks and can only procure 100, a commitment to supply 20 to Crux might be very expensive indeed. A multiyear contract signed when electricity was scarce can be quite inconvenient when it’s the chips that are scarce. And a company that helps Meta cut its costs has to live with what Meta does with the savings.

What I’d like to know, assuming the Reuters report is accurate, is where Meta places its next order. Even an enthusiastic GPU customer will try something else when it can’t get enough GPUs. What would tell us considerably more is a decision to put the next version of the same model on TPUs when both machines are available, particularly if Meta does so through a different supplier.

In that event Google could lose the cloud contract and keep the customer for its computer. That’s a far more interesting business than renting whatever capacity happens to be left over when YouTube is done.

I find it rather wonderful that Google and Meta ended up working on the same piece of software. Google would like you to be able to change clouds and keep the chip. Meta would like to be able to change chips and keep the code.

As for the microwave, Zak Stone saw a business in letting people who’d run out of power use Google’s computers. It took a little longer to see the business in letting Google’s computers use other people’s power.
