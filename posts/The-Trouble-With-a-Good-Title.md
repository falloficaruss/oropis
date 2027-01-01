# The Trouble With a Good Title

*Oropis · December 31, 2026*

I have a suggestion for a particularly difficult test of the intelligence of an AI assistant. Give it an email from a recruiter, a proposed time for an interview, the name of the company doing the interviewing and access to the applicant’s calendar. Ask it to put the interview on the calendar.

The answer I’m looking for is “Lunch”.

There are, of course, any number of circumstances in which this would be a lousy answer, starting with the possibility that the interview is at nine in the morning. I’m interested in the case where the applicant’s colleagues can see the names of her appointments. An exceedingly conscientious assistant might include the name of the prospective employer, the position in question, the name of the interviewer and a helpful reminder to ask about the signing bonus. It would be quite a feat of information extraction.

It might also accelerate her availability for the position.

[Google Calendar](https://support.google.com/calendar/answer/15716974?hl=en) has long since worked out a perfectly satisfactory answer to this problem. You can let someone see that you’re busy while keeping the details of what you’re busy doing to yourself. The interesting bit about “Busy” is how much work went into making a particularly bad summary of a meeting.

I thought about that distinction while reading [Anthropic’s account](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider) of what it had inadvertently been sending to Sift, the company it uses to help identify fraudulent activity. Among the things Sift received were the titles of conversations people had with Claude.

Who wrote the titles?

For the most part, Claude did.

## The Subject Line

There’s an old problem with email that will be familiar to anyone who has tried to keep the contents of a message private. [Proton Mail explains](https://proton.me/support/what-is-encrypted-within-protonmail) that it encrypts the subject line of a message, although the subject line doesn’t get the same end-to-end protection as the body of a message between two Proton Mail users.

I can think of quite a few situations where, given the choice between the two, I’d prefer to keep the subject line to myself. “Acquisition of Acme Ltd” is rather more interesting than “Thursday’s fine. How about 3?”

I do, however, get to write the subject line. One of the more useful things I can put there is “Re: Thursday”.

Claude has a different set of incentives in naming a conversation. Go back through three months of chats and try to find the one in which you worked out how much you could afford to pay for Acme. “Thursday” is a terrible name. Even “Acquisition of Acme Ltd” is less useful than “Acme valuation at a 12% cost of capital”, particularly if the reason you’re looking for the conversation is that you want to see what happens at 10%.

The more useful Claude makes that title for the person scrolling down the sidebar, the more useful it’s liable to be to somebody else scrolling down the sidebar. A very good summary can dispense with the need to read the conversation altogether. That’s what you wanted it to do!

There’s a second complication. Suppose a colleague, a client and I all send you an email about Acme. For each of us there’s a record of the words we used, and a reasonably straightforward answer to the question of who we sent them to. You ask an assistant to make sense of the three emails and it comes up with “Acme unlikely to make payroll in April”. There’s a decent chance that none of us sent that sentence to anybody.

Who’s responsible for deciding where it goes?

## What Went to Sift

It’s worth being precise about the two incidents that prompted [Anthropic’s December 31 apology and promise of an audit](https://www.reuters.com/business/anthropic-audit-data-practices-vendor-ties-after-privacy-incidents-2027-01-01/), particularly since combining the most alarming detail of each produces a third, considerably more alarming incident for which there’s no evidence.

One was a [fraud prevention experiment in Claude Desktop](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude). Anthropic says it ran from December 15 to 27 on fewer than 10% of accounts using the app on its individual plans. The company collected information about the computers running Claude, including hardware characteristics and certain system settings. It says the test didn’t read what people typed, their chats or their documents. Team and Enterprise accounts were excluded. Anthropic ended the experiment and said it was deleting the data.

The [separate disclosure about Sift](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider) extends considerably further back. It covers titles on Claude’s web and desktop products across all plans from June 2024 to December 2026, along with other products over shorter periods. Some titles reproduced a user’s words. Users could also edit them. There were page addresses that could contain prompt text and, in limited circumstances, mobile location information.

Anthropic says Sift didn’t receive full conversations, and that Sift told the company it didn’t use the titles to train its models. The two companies were working to delete the relevant data. Nothing in that account suggests anyone at Sift sat down to read a customer’s negotiating position. Acme, thankfully, is my invention.

The detail I keep coming back to is that a company could have bought Claude for its employees, correctly understood [Anthropic’s default commitment on training with commercial customer data](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training), been excluded from the desktop experiment, and still had chat titles sent to a third party.

An awful lot of effort has gone into getting AI companies to answer the question “Are you training on my data?” Here we have two companies that could both answer that question to a customer’s satisfaction and still have a great deal of explaining to do.

## The Value of a Bad Description

The case for employing a company like Sift is fairly straightforward. Suppose a store has a new customer coming in to buy a telephone. All the store knows is that the customer hasn’t bought a telephone from it before. A company doing business with a great many stores may have considerably more to go on in deciding whether to accept the order.

Indeed, [Sift’s own account of the business](https://sift.com/index-report-q4-2026/) is full of examples of how much more informative a collection of apparently innocuous events can be than any one of the events viewed in isolation. That’s an excellent reason to hire a specialist. It’s also an excellent reason to be particularly careful about the innocuous events.

There’s a temptation here to debate how sensitive a chat title is. I’d start a step earlier. What would you pay a fraud prevention company to find out?

Imagine that you’re getting a thousand new accounts an hour, nearly all of which go straight to the same obscure part of your application and perform the same action. I can readily imagine being interested in the fact that a thousand people opened a project. I have a much harder time coming up with a reason why the name the thousand-and-first person gave her project should go along for the ride. Anthropic, for its part, says the vendor didn’t need all the information it received.

The distinction is quite easy to make on a whiteboard. Draw a little box labelled “Project opened”. Now ask an engineer who’s trying to figure out why a particular project won’t open to tell you everything she wishes she had in that box. Then ask the person investigating a complaint about a missing file. Then ask the fellow who’s trying to determine which parts of the product are worth spending more money on.

Every one of these people has a job you’d like them to do. Each has a perfectly sensible reason for wanting a more informative description of what just happened. The customer who would like the description to be considerably worse is seldom at the meeting.

This is one reason I found an otherwise fairly obscure detail of [Apple’s description of Private Cloud Compute](https://security.apple.com/blog/private-cloud-compute/) so interesting. Apple says it left a general-purpose logging facility out of the system altogether. The records and measurements that can leave one of its servers have to be specified in advance, structured and reviewed.

I have no idea what it would cost Anthropic to adopt a similar constraint across its applications. A server processing a request for Apple and a desktop application with years of chat history are very different things. What’s instructive about Apple’s approach is who has to make the case for an exception. The engineer who needs one more piece of information has to go and ask for it.

## The Most Expensive Email

Here’s a small exercise. Imagine you run a business that’s negotiating a new lease. You’ve got a draft from the landlord, a spreadsheet with three years of rent payments and a long email thread with your partners. You’d like an assistant to recommend what you ought to offer.

I’ll give you a choice of two assistants. The first is a considerably better negotiator. The second gets to read one more email.

The email is from your largest tenant, who sublets half the premises and has just told you he’s moving out.

I’d take the second assistant. I suspect the first would write a wonderful letter committing me to a building twice the size I needed.

This is a problem for the AI business that gets more acute the better its products get. When I ask a model to explain the difference between a gross lease and a net lease, the supplier of the model has already done most of the work required to give me a useful answer. When I ask it whether *I* should renew *my* lease, a remarkably large proportion of the work consists of getting me to give it an email.

The supplier can lower the price of a million tokens. It can give me a bigger context window. It can even [build the connection to my inbox and calendar](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors) so I don’t have to go looking for the email myself. I can undo the economic benefit of a good deal of that investment by leaving a single box unchecked.

What makes this particularly difficult to measure is that the company can still have my subscription. I may use the product every day. For that matter, I may use more tokens going back and forth trying to describe a suitably anonymised version of my predicament than I would have used had I simply handed over the correspondence. Anyone measuring my enthusiasm for the product by my consumption of it might conclude that things were going splendidly.

## Busy

One of the more consequential decisions a company buying AI software can make, then, is which company gets to build the application around the model. There’s a useful detail near the top of Anthropic’s Sift disclosure. The list of places from which titles weren’t shared includes the Claude API, Amazon Bedrock, Google Vertex AI and Microsoft Foundry.

A company building its own assistant on one of those services could make precisely the same mistake with a different vendor. It would, however, get to decide whether to generate a title at all, where to put it and which information its suppliers need to do their jobs. There’s a business here for whoever can take those decisions off the customer’s hands convincingly enough to get access to that last email.

As for my proposed intelligence test, I’ve changed my mind about the answer. “Lunch” is going to be awfully confusing in six months when the applicant is trying to remember whom she met and what they offered her.

I’d like the assistant to write the most detailed, useful account of the interview it possibly can. I’d like the name of the company, the names of the interviewers, the position, the bonus and a link to the original correspondence.

I’d also like it to know that as far as the rest of the office is concerned, I’m busy.
