# BA with R — Learn it for the first time

Start with one lesson, about 10 minutes. You do not need to learn every formula today. Read the story, follow the steps, and try the easy question. The full exam reference is later in this guide.

## Before lesson 1: five words you need
- Dataset: a table of information.
- Record or observation: one row, such as one customer.
- Feature or predictor: an input column, such as age.
- Outcome: the answer we want to predict, such as whether the customer buys.
- Model: a rule learned from examples to help make predictions or describe patterns.

## Your first pass
Go through the lessons in order. First understand the everyday idea. On a later pass, open the exam details in the tracker and practice calculations on paper. Basic understanding and exam readiness are separate steps.

## 1. Let nearby examples vote
Course topic: kNN: distance, voting, and choosing k

### Picture this
Imagine deciding whether a new customer will buy something. You find three past customers who are most similar. Two bought it and one did not. Your prediction is “will buy.” That is the basic idea of kNN.

### Step by step
1. A record means one row: for example, one customer. A feature means one fact about that customer, such as age.
2. A class is the answer category: “buys” or “does not buy.” A neighbor is a similar past example.
3. The k tells you how many neighbors get a vote. With k=3, use three neighbors.
4. Count the votes. The category with the most votes becomes your prediction.
5. Later, learn how distance measures similarity. Age and income need comparable scales so dollars do not overpower years.

### One thing to remember
kNN = look at similar past examples and let them vote.

### Try this
The three nearest customers have answers Yes, Yes, No. With k=3, what do you predict?

### Walk through the answer
Yes. You counted two Yes votes and one No vote. The majority is Yes.

## 2. Predict a chance of Yes
Course topic: Logistic regression: probability, odds, and logit

### Picture this
A bank wants to know whether a customer will accept a loan. Instead of immediately saying Yes or No, logistic regression first estimates a chance, such as 80%.

### Step by step
1. Binary means there are two possible answers, such as Yes and No. We often write Yes as 1 and No as 0.
2. Probability means chance. A probability of 0.8 is the same as 80%, or about 8 out of 10 in the long run.
3. A cutoff turns a chance into a Yes/No prediction. In the lecture code, above 0.5 means Yes; 0.5 or below means No.
4. Odds compare Yes with No. If 8 out of 10 say Yes and 2 say No, the odds are 8 to 2, or 4 to 1.
5. You do not need the logit formula yet. First understand chance, odds, and cutoff. The formulas are in the next level below.

### One thing to remember
Logistic regression estimates the chance of a two-category outcome.

### Try this
The estimated chance is 70%. The rule predicts Yes when the chance is above 50%. What is the prediction?

### Walk through the answer
Yes, because 70% is above 50%. Written as decimals, 0.7 is above 0.5.

## 3. Read what a logistic model tells you
Course topic: Logistic regression: coefficients and R output

### Picture this
Suppose the model says each extra $1,000 of income multiplies the odds of accepting a loan by 1.06. It means the odds become a little higher as income rises.

### Step by step
1. A predictor is an input, such as age or income. The outcome is the answer we want to predict.
2. A coefficient is a number describing how an input is related to the outcome in the model.
3. For logistic regression, a positive coefficient means higher odds of Yes as that input rises. A negative coefficient means lower odds. Keep the other inputs the same when interpreting it.
4. An odds ratio is a multiplier. 1 means no change in odds. Above 1 means higher odds. Below 1 means lower odds.
5. If the multiplier is 1.06, odds rise by 6%. That is not the same as adding 6 percentage points to the chance.
6. In R, glm(..., family="binomial") fits this model. predict(..., type="response") asks it for chances. Read the full code only after this idea feels familiar.

### One thing to remember
A logistic coefficient describes direction; an odds ratio describes a multiplier.

### Try this
An odds ratio is 1.20. Do the odds increase, decrease, or stay the same?

### Walk through the answer
Increase. The new odds are 1.20 times the old odds: a 20% increase in odds.

## 4. Count right answers and mistakes
Course topic: Confusion matrices and classification rates

### Picture this
Imagine a fire alarm. Sometimes it rings when there is a fire. Sometimes it rings when there is no fire. We give these different results names so we can measure how useful the alarm is.

### Step by step
1. Positive means the event we are looking for: here, a fire. It does not mean “good.”
2. True positive: the alarm says Fire, and there really is a fire. True negative: it says No fire, and there is no fire.
3. False positive: it says Fire, but there is no fire. This is a false alarm. False negative: it says No fire, but there is a fire. This is a missed fire.
4. Accuracy asks: out of all cases, how many predictions were right? If 8 of 10 were right, accuracy is 80%.
5. Recall asks: out of the real fires, how many did we catch? If there were 5 real fires and we caught 4, recall is 4/5=80%.
6. Specificity asks: out of the no-fire cases, how many did we correctly leave alone? Learn one question at a time before memorizing the formulas.

### One thing to remember
Accuracy = correct overall. Recall = how many real positives we catch.

### Try this
There were 4 real fires. The alarm caught 3 and missed 1. What is recall?

### Walk through the answer
3 out of 4, or 75%. Start with the real fires, then count how many were caught.

## 5. Make groups without answer labels
Course topic: Clustering foundations and standardization

### Picture this
A shop has customer ages and spending amounts, but no existing customer types. It wants to discover groups such as similar shoppers. That task is clustering.

### Step by step
1. Classification starts with known answer categories and learns to predict them. Clustering starts without those answer labels and looks for groups.
2. A good group contains similar records. Different groups should be meaningfully different.
3. A center, also called a centroid, is the average location of a group. For ages 20 and 30, the average age is 25.
4. Different units can overwhelm a comparison. Spending in thousands of dollars may dominate age in years.
5. Standardizing puts numbers on a comparable scale. A standardized value of 0 means average, +1 means one standard deviation above average, and -1 means one below. Standard deviation describes how spread out the values are.

### One thing to remember
Clustering = discover groups of similar records.

### Try this
You have customers but no known customer-type labels. You want to discover similar groups. Is this classification or clustering?

### Walk through the answer
Clustering. You are discovering groups rather than predicting an already known answer category.

## 6. Build groups by moving their centers
Course topic: k-means: run the algorithm by hand

### Picture this
Put four houses at positions 1, 2, 8 and 9 on one straight road. You want two groups. Start a group center at 1 and another at 8.

### Step by step
1. Choose the number of groups first. This is K. Here, K=2.
2. Give each house to its nearest center. Positions 1 and 2 join the first group. Positions 8 and 9 join the second.
3. Move each center to the average of its group. The first becomes (1+2)/2=1.5. The second becomes (8+9)/2=8.5.
4. Check the assignments again using the new centers. In this example they stay the same, so we stop.
5. This repeat-and-move process is k-means. Different starting centers can sometimes give different final groups.

### One thing to remember
k-means = assign to nearest center, average, and repeat.

### Try this
A group contains positions 2 and 6. Where should its new center be?

### Walk through the answer
At 4. Add 2+6=8, then divide by the two positions: 8/2=4.

## 7. Decide how many groups are useful
Course topic: Choose K: elbow and silhouette

### Picture this
Should a shop create 2 customer groups, 3 groups, or 10 groups? More groups can fit the data more closely, but extra groups may stop adding much useful information.

### Step by step
1. The elbow method looks for the point where adding more groups stops helping very much. Think of a bend in a line.
2. WSS measures how spread out the points are around their own group centers. Smaller means tighter groups.
3. Adding groups usually lowers WSS, so you do not simply pick the smallest WSS. Look for the bend.
4. Silhouette asks whether a point fits its own group better than nearby groups. Near +1 is good; near 0 is on the border; negative suggests it may fit another group better.
5. Compare average silhouette scores: a higher average is usually better. Also ask whether the groups make sense for the business.

### One thing to remember
Elbow = where extra groups help less. Silhouette = how well the groups fit.

### Try this
Two choices have average silhouette scores 0.30 and 0.70. Which looks better by this measure?

### Walk through the answer
0.70. A higher average silhouette suggests clearer, better-separated groups.

## 8. Join the closest groups, one step at a time
Course topic: Hierarchical clustering and linkage

### Picture this
Imagine each person at a party starts alone. The two most similar people form a pair. Then the closest remaining people or groups join. Keep going until everyone is part of one large group.

### Step by step
1. This is agglomerative hierarchical clustering. Agglomerative just means building up by joining groups.
2. Start with each record in its own group.
3. Join the two closest groups, then work out the distances again.
4. A linkage rule tells you how to measure distance between groups. Single linkage uses the closest pair of members. Complete linkage uses the farthest pair. Centroid linkage compares the group averages.
5. The joining history can be drawn as a tree called a dendrogram. Cutting across the tree lets you choose how many groups remain.

### One thing to remember
Hierarchical clustering = keep joining the closest groups and record the history.

### Try this
The distances between members of two groups are 2, 5 and 8. What distance does single linkage use? What does complete linkage use?

### Walk through the answer
Single uses the smallest, 2. Complete uses the largest, 8.

## 9. Keep the useful input columns
Course topic: Feature selection and the curse of dimensionality

### Picture this
Suppose you want to predict whether a customer buys a product. Age and past purchases might help. A random customer ID probably does not. More columns are not always better.

### Step by step
1. A feature is an input column. Dimension is the number of input columns. Five input columns means five dimensions.
2. Feature selection means choosing which existing columns to keep. You could keep age and spending and remove an irrelevant ID.
3. Two columns may repeat almost the same information. If so, you might keep just one.
4. Too many irrelevant columns can hide useful patterns. This is part of the curse of dimensionality: it becomes harder to find meaningful neighbors as the number of inputs grows.
5. Feature extraction is different: it makes new combined columns. PCA, in the next lesson, does this.

### One thing to remember
Feature selection = keep useful columns. Feature extraction = create new combined columns.

### Try this
You remove customer ID and keep age and income. Did you select existing features or create new combined features?

### Walk through the answer
You selected existing features. This is feature selection.

## 10. Replace several columns with a few summaries
Course topic: PCA: components, loadings, scores, and variance

### Picture this
A dataset measures several related facts about each cereal. PCA tries to combine those numerical columns into fewer new columns while keeping much of the variation in the data.

### Step by step
1. Variation means how much values differ. PCA looks for combinations that capture a lot of those differences.
2. A principal component, or PC, is one new combined column. PC1 captures the most variation. PC2 captures the most remaining variation in a new perpendicular direction.
3. A loading is an ingredient weight: how much an original column contributes to a PC. A score is a row’s value on that new PC.
4. Variance explained tells you how much of the original variation a PC captures. If PC1 explains 60% and PC2 explains 25%, together they explain 85%.
5. Scaling matters because a column with large units can dominate. In R, scale.=TRUE asks PCA to put columns on comparable scales first.

### One thing to remember
PCA = create fewer combined columns that keep much of the data’s variation.

### Try this
PC1 explains 60% and PC2 explains 25%. How much do they explain together?

### Walk through the answer
85%. Add 60%+25%. If your target is 80%, these two components meet it.

## 11. Summarize rows, then read a price prediction
Course topic: Aggregation and linear regression interpretation

### Picture this
You have many house-sale rows. You want the average price for each neighborhood. Instead of reading every house, you create one summary row per neighborhood.

### Step by step
1. Aggregate means collect records into groups and summarize each group.
2. Suppose neighborhood A has prices 100 and 200. Its mean, or average, is (100+200)/2=150.
3. In R, aggregate(..., FUN=mean) calculates group averages. FUN=sum calculates group totals.
4. Aggregation usually means fewer rows. Feature selection means fewer input columns. They change different parts of the table.
5. Linear regression predicts a number, such as price. Logistic regression predicts a chance of a two-category answer.
6. For a linear price model, a room coefficient of 4.2 with price measured in $1,000s means one extra room is associated with $4,200 more predicted price, keeping other inputs the same.

### One thing to remember
Aggregation = one summary per group. Linear regression = predict a number.

### Try this
Group A has values 10 and 20. What is its average? Does this summarize rows or choose input columns?

### Walk through the answer
The average is (10+20)/2=15. It summarizes rows.

## 12. Read the groups R gives you
Course topic: Clustering in R and interpreting profiles

### Picture this
After R groups customers, you still need to explain what each group looks like. A group number alone, such as Group 2, does not tell you its meaning.

### Step by step
1. The cluster assignment tells you which group each row belongs to. In R, km$cluster contains these assignments.
2. The group centers show the average feature values within each group. In R, km$centers contains these averages.
3. If the input was standardized, a center above 0 is above the overall average for that feature. A center below 0 is below it.
4. For example, spending=+1 and visits=-1 describes a group with higher spending but fewer visits than average.
5. A plot helps you see patterns, but a two-dimensional picture may hide differences in other columns. Describe the numbers as well.
6. In the course USArrests example, UrbanPop means percent urban population. It does not mean total population.

### One thing to remember
Assignments tell you who belongs where. Centers tell you what each group is like.

### Try this
A standardized group center has spending=+1.2 and visits=-0.7. Describe the group in ordinary words.

### Walk through the answer
This group spends more than average and visits less often than average. The values are relative to the original input-data averages.

---


# How to do it — step-by-step reference

Checked November 17, 2026. Syllabus pp. 1–3: Exam 2 is scheduled December 9, worth 32%; exams are non-cumulative, handwritten, and allow no electronic devices. The syllabus defers detailed exam format to a later Canvas discussion announcement. This guide infers the topic boundary from the post–Exam 1 schedule; it is not an official instructor review. Available sources: Weeks 9, 10 and 12. Week 13 (November 18) Text Mining & Exam 2 Summary is scheduled but absent locally. Text mining remains pending source confirmation; no guessed lecture content or official question counts are included. Week 10 slides 55–72 are project grading/review; tree material there is supporting context, not confirmed standalone Exam 2 scope. Classifier names listed without instruction (SVM, neural networks, ensembles, Bayes, rule-based methods) are not expanded into exam units.

## 1. Let nearby examples vote
Week 9, slides 5–8

### How the vote works
Start with past customers whose answers you already know. These are “labeled observations”: labeled just means we know Yes or No. Find the most similar customers, count their votes, and choose the answer with more votes. k is how many customers vote.

### What “distance” means
Distance is a number measuring how different two customers are. Smaller means more similar. With one fact, such as age, ages 20 and 23 are 3 years apart. With two facts, use this recipe: subtract the values in each column; square each difference (multiply it by itself); add the squares; take the square root. Example: differences of 3 and 4 give 3×3 + 4×4 = 25, then √25 = 5. This is called Euclidean distance.

### Why we adjust the units first
Income might differ by 10,000 dollars while age differs by only 3 years. Without adjustment, income can overwhelm the comparison just because its numbers are larger. Scaling puts the columns on a comparable footing. Learn that adjustment from the training examples, then reuse it for new examples.

### How many neighbors should vote?
Try several k values on practice examples set aside for checking. These are validation data. Count how many answers each choice gets wrong and favor the k with fewer mistakes. k=1 listens to one person and can be easily misled. A very large k can listen to so many people that it overlooks a useful local group. Save a separate test set for the final check.

### Worked example
Sam is 30 years old. We do not know whether Sam will buy a product. We will use past customers to make a prediction. To keep this first example simple, age is the only fact we compare.

| Past customer | Age | Gap from Sam’s age (30) | Did this customer buy? |
| --- | --- | --- | --- |
| Anna | 29 | 1 year | No |
| Ben | 32 | 2 years | Yes |
| Cara | 35 | 5 years | Yes |

#### 1. Find who is most similar
For this example, similar means close in age. Anna is 1 year away from Sam, Ben is 2 years away, and Cara is 5 years away. The order from nearest to farthest is Anna, Ben, Cara.

#### 2. Try k = 1: one customer votes
k means how many neighbors we use. With k=1, use only the nearest customer: Anna. Anna did not buy. Our prediction for Sam is therefore No. Ben and Cara do not vote in this version.

#### 3. Try k = 3: three customers vote
Use Anna, Ben, and Cara. Their answers are No, Yes, Yes. Count them: 1 No and 2 Yes. Yes has more votes. Our prediction for Sam is therefore Yes.

#### 4. Notice what changed
Sam did not change, and the old customers did not change. We changed how many customers could vote. That changed the prediction. This shows why choosing k matters.

Nearest tells us WHO votes. k tells us HOW MANY vote. Their known answers tell us WHAT they vote.

In a graph example, a “point” just represents one customer. A pair such as (2, 4) records two facts about that customer. A “class” is the known answer, such as No or Yes. Our age-only example uses one fact so you can learn the voting first.

### Try it on paper
A new customer is age 40. The nearest past customers are: Alex, age 39, bought Yes; Blair, age 42, bought No; Casey, age 44, bought No. First use k=1. Who votes, and what is the prediction? Then use k=3. How many Yes and No votes are there, and what is the prediction?

### Answer
For k=1, Alex is the only voter because age 39 is closest to 40. Alex bought, so predict Yes. For k=3, all three vote: Yes, No, No. That is 1 Yes and 2 No votes, so predict No. The age gaps are 1, 2, and 4 years; smaller gaps mean nearer neighbors.

## 2. Predict a chance of Yes
Week 9, slides 9–21

### Why use this model?
We want a chance of a Yes/No answer. Ordinary linear regression predicts a number and could give an impossible chance such as 120%. Logistic regression uses a curved conversion that keeps its chance between 0% and 100%.

### Chance, then odds, then logit
Use one idea at a time. If 8 people say Yes and 2 say No, the chance of Yes is 8 out of 10 = 0.8 = 80%. Odds compare Yes to No: 8 divided by 2 = 4, or 4 to 1. Logit is just the natural logarithm of those odds: ln(4), about 1.386. ln is a calculator operation; do not confuse the logit with the chance.

### Turn the chance into an answer
The lecture code predicts Yes when the chance is greater than 0.5 (50%). Otherwise it predicts No. So 0.7 becomes Yes, 0.3 becomes No, and exactly 0.5 becomes No under this particular rule.

### Worked example
If eta=ln(3)=1.0986, odds=3 and p=3/4=0.75. With a 0.5 cutoff, predict class 1.

### Try it on paper
Find odds and logit when p=0.8. Find p when eta=0.

### Answer
Odds=4, logit=ln(4)=1.3863. At eta=0, p=0.5; the lecture’s strict >0.5 rule assigns class 0.

## 3. Read what a logistic model tells you
Week 9, slides 22–30; Week 10, slides 67–71

### Read the direction first
A coefficient is a model number attached to an input, such as income. In logistic regression, positive means increasing the input is associated with higher odds of Yes; negative means lower odds. Imagine the other inputs staying the same.

### Read the multiplier second
The odds ratio tells you how many times to multiply the old odds. A ratio of 1.20 means 20% higher odds. A ratio of 0.80 means 20% lower odds. When given a coefficient b instead, the multiplier is exp(b), also written e to the power b. exp is a calculator or R operation.

### Check the units and categories
If income is recorded in thousands of dollars, one unit means $1,000. A model effect “per unit” then means per $1,000. For a category such as Graduate, the effect compares that category with the model’s reference category. Check which answer is treated as Yes before interpreting the direction.

### What does significant mean?
A small p-value is evidence that the effect is not zero under the model’s assumptions. It does not automatically mean the effect is big or useful. First read the direction, then the size and units, then the evidence.

### Worked example
If b=ln(2), each one-unit increase doubles odds. Starting at p=0.2 (odds=0.25), doubled odds=0.5 gives p=1/3, not 0.4.

### Try it on paper
A coefficient is -0.4. What happens to odds for one additional unit? What does type="response" return?

### Answer
exp(-0.4)=0.6703: odds fall about 32.97%. type="response" returns predicted probabilities; a separate cutoff produces classes.

### R example
```r
fit <- glm(y ~ age + income, data=train.df, family="binomial")
summary(fit)
p <- predict(fit, newdata=test.df, type="response")
pred <- ifelse(p > 0.5, 1, 0)
```

## 4. Count right answers and mistakes
Week 9, slide 31; Week 10, slide 72

### Name the four boxes
Choose what counts as positive; for a loan model it might mean Accepts. True positive = predicted Accepts and actually Accepts. False positive = predicted Accepts but actually Does not. True negative = predicted Does not and actually Does not. False negative = predicted Does not but actually Accepts. “True” means correct; “false” means mistaken.

### Calculate one rate at a time
Accuracy: add all correct answers, then divide by all cases. Recall: start with the actual positives and ask how many we caught. Specificity: start with the actual negatives and ask how many we correctly rejected. False-positive rate: among actual negatives, how many did we falsely flag? False-negative rate: among actual positives, how many did we miss?

### Why accuracy can fool us
If only 1 of 100 people accepts, predicting Nobody accepts gets 99% accuracy. But it catches none of the acceptors. Recall would be 0%. Ask which mistake matters for the business.

### Check the model on new examples
Training data are examples the model learned from. Test data are examples it did not learn from. Strong training results but weak test results can mean the model learned too many details that do not carry over. This is called overfitting.

### Worked example
The bank matrix has TN=1794, FN=65, FP=18, TP=123 (N=2000). Accuracy=1917/2000=0.9585; recall=123/188=0.6543; specificity=1794/1812=0.9901; FPR=0.0099; FNR=0.3457.

### Try it on paper
With TN=80, FP=10, FN=5, TP=5, compute accuracy, recall, specificity and FNR. Is accuracy alone enough?

### Answer
Accuracy=85%; recall=50%; specificity=80/90=88.89%; FNR=50%. Half of the real positives are missed despite 85% accuracy.

### R example
```r
cm <- table(predicted=pred, actual=test.df$y)
cm
# Read row/column labels before selecting TN, FP, FN, TP.
```

## 5. Make groups without answer labels
Week 10, slides 5–12

### Find groups without known answers
Classification learns from known Yes/No or other class answers. Clustering has no known class answers to learn. It discovers groups using similarity in the input facts.

### Put different units on a fair scale
A standardized value tells you how far a value is from the column average, measured using that column’s usual spread. Recipe: value minus mean, then divide by standard deviation. Mean means average; standard deviation measures spread. If age=30, mean=40 and spread=10, the result is (30−40)/10 = −1.

### Find a group’s center
Average each input separately. For customers aged 20 and 30 who spend 100 and 200, the center is age 25 and spending 150. The center is an average description; it need not be a real customer.

### Choose facts that make sense
Age or spending may describe useful similarities. A customer ID is just a name written as a number. Including it can create meaningless distances. Cluster labels such as 1 and 2 are names too; Group 2 is not automatically better than Group 1.

### Worked example
For age 30 with mean 40 and sd 10, z=-1. For income 60 with mean 50 and sd 20, z=0.5. Relative to standardized (0,0), distance=sqrt(1+0.25)=1.118.

### Try it on paper
Find the centroid of (2,4), (4,8), (6,6). Why exclude customer ID from distance?

### Answer
Centroid=(4,6). An ID encodes identity rather than meaningful similarity; its numerical scale would create artificial distances.

## 6. Build groups by moving their centers
Week 10, slides 13–23, 31

### The four repeating steps
1. Choose K, the number of groups. 2. Pick starting centers. 3. Put every record in the group with the nearest center. 4. Move each center to its group’s average. Repeat steps 3 and 4 until the groups stop changing or the stopping rule is reached.

### How tight are the groups?
WSS is short for within-cluster sum of squares. It measures how far points sit from their own centers. For each point: find its distance from the center and square it. Add those squared distances for all points. Smaller WSS means tighter groups.

### Why a second run can differ
Starting centers can affect the answer. Trying several starts can find a better grouping. A random seed lets you repeat a random run. Unusual extreme points, called outliers, can pull a center toward them because the center is an average.

### Worked example
Points 1,2,8,9 with initial centers 1 and 8: assign {1,2} and {8,9}; new centers 1.5 and 8.5. Assignments remain unchanged. Total WSS=0.25+0.25+0.25+0.25=1.

### Try it on paper
Points 0,2,10,12; centers 0 and 10. Run one assignment/update step and calculate WSS.

### Answer
Clusters {0,2} and {10,12}; centers 1 and 11. WSS=1+1+1+1=4.

## 7. Decide how many groups are useful
Week 10, slides 24–30; Week 12, slides 55–58

### Read an elbow plot
Imagine WSS drops from 100 to 45 to 30 to 28 as you try more groups. The big improvements happen early; the last improvement is small. Look for the bend where the benefits start to flatten. Adding groups generally lowers WSS, so the lowest value alone does not tell you the best number of groups.

### Read a silhouette score
Near +1: the point fits its own group well. Near 0: it is near a boundary. Below 0: another group may fit it better. To calculate it, call the average distance to its own group a, and the average distance to its closest other group b. Subtract a from b, then divide by whichever of a and b is larger.

### Choose a useful grouping
Compare the average silhouette for different numbers of groups; higher is usually better. Then ask whether the groups are understandable and useful. An elbow and a silhouette score may suggest different choices.

### Worked example
If a=4 and b=3.5, s=(3.5-4)/4=-0.125, matching the Week 10 worked example. The point is on average closer to a neighboring cluster.

### Try it on paper
K=2,3,4 have average silhouettes 0.42,0.61,0.49. Which is favored? Calculate s when a=2,b=5.

### Answer
K=3 is favored by average silhouette. s=(5-2)/5=0.6. Consider the business use before final selection.

## 8. Join the closest groups, one step at a time
Week 10, slides 32–52, 74–75

### Build from the bottom up
Start with one group per record. Join the two closest groups. Update the distances. Join the closest groups again. Continue until everything is joined. This is called agglomerative: it means building up by joining.

### Choose how group distance is measured
Single linkage: use the closest pair of members, one from each group. Complete linkage: use the farthest pair. Centroid linkage: compare the group averages. The rule changes which groups are considered close.

### Read the tree picture
The picture is a dendrogram, meaning a tree of joins. Each leaf is a record. A join shows two groups combining. The height tells you the dissimilarity at that join. Draw a horizontal cut between joins and count the branches it crosses: that is the number of groups left.

### What this method cannot undo
Once two groups join, later steps do not separate them. You can choose the number of groups after building the tree, but the early joins stay fixed. Large datasets can make this method slow and memory-intensive.

### Worked example
For A={0,2} and B={5,9}, cross-distances are 5,9,3,7. Single=3; complete=9; centroid distance=abs(1-7)=6.

### Try it on paper
After merging A and B, their distances to C are 2 and 7. What is the merged distance under single and complete linkage?

### Answer
Single=min(2,7)=2; complete=max(2,7)=7. Centroid linkage requires the actual centroids and cannot be inferred from these two distances alone.

## 9. Keep the useful input columns
Week 12, slides 6–24

### Count the input columns
A feature is an input column. Five input columns means five dimensions. Turning a category such as color into several Yes/No columns can increase that number.

### Why fewer useful columns can help
Extra facts are useful only when they add helpful information. Lots of irrelevant columns can make similar records harder to recognize. This difficulty as the number of columns grows is called the curse of dimensionality.

### Choose original columns to keep
Use business knowledge first. Remove irrelevant or unreliable inputs. Check whether two columns repeat much the same information. A strong positive or negative correlation can signal that repetition. A fitted decision tree can also suggest useful inputs, but a column missing from one tree is not proof it is always useless.

### Compare percentages fairly
Suppose phone A has 40 churners out of 100 customers and phone B has 10 out of 20. B has fewer churners but a higher churn rate: 50% versus 40%. In R, margin=1 means calculate percentages within each row.

### Selection or extraction?
Selection keeps some original columns. Extraction makes new combined columns. Keeping age and income is selection. Replacing them with a weighted combination is extraction.

### Worked example
Phone A has 40 churners out of 100; phone B has 10 out of 20. A has more churners, but B has the higher churn rate (50% versus 40%).

### Try it on paper
Is keeping age and income selection or extraction? Is PC1=0.7*age+0.7*income selection or extraction? Interpret margin=1.

### Answer
Keeping original columns is selection; constructing PC1 is extraction. margin=1 normalizes each row so that its proportions sum to 1.

### R example
```r
tab <- table(df$phone, df$churn)
prop.table(tab, margin=1)
cor(numeric.predictors)
```

## 10. Replace several columns with a few summaries
Week 12, slides 25–39

### Make new summary columns
PCA combines numerical input columns. The first new column, PC1, captures as much variation as possible. PC2 captures as much remaining variation as possible in a perpendicular direction. Variation means how much the data values differ.

### Weights versus row values
A loading is a weight in the recipe for a new component. A score is one row’s result after using that recipe. Think of loadings as recipe amounts and scores as the finished results. R stores the weights in $rotation and the row results in $x.

### How much variation did we keep?
If PC1 keeps 60% and PC2 keeps 25%, together they keep 85%. Add the percentages in order until you reach the target. If R gives standard deviations instead of variances, square each standard deviation first. Divide each squared value by the total to get its share.

### Why units still matter
A column measured in large units may dominate PCA because it has large numerical variation. scale.=TRUE adjusts the inputs to comparable scales. Use numerical input columns, remove IDs and the answer column, and deal with missing or constant values first.

### What the components tell us
A large loading in absolute size means a strong contribution. A negative sign indicates direction, not that the input is unimportant. Keeping lots of input variation does not guarantee that those components predict your outcome well.

### Worked example
If component standard deviations are 3,2,1, variances are 9,4,1 (sum 14). PC1 explains 64.29%; first two explain 92.86%, so two meet a 90% target. For centered x=(2,4) and loading=(0.6,0.8), the score is 4.4.

### Try it on paper
Variances are 5,3,2. How many PCs reach 80%? Where are scores and loadings stored? Why might sodium dominate an unscaled cereal PCA?

### Answer
Two PCs reach (5+3)/10=80%. Scores are $x; loadings are $rotation. Sodium may have much larger numerical variance because of its measurement scale.

### R example
```r
pca <- prcomp(numeric.predictors, center=TRUE, scale.=TRUE)
summary(pca)
pca$rotation
head(pca$x)
cumsum(pca$sdev^2 / sum(pca$sdev^2))
```

## 11. Summarize rows, then read a price prediction
Week 12, slides 40–49

### Make one summary per group
Aggregation collects rows into groups, then calculates a summary for each group. For example, you can calculate one average house price per neighborhood. This usually reduces the number of rows, not the number of input facts.

### Read the grouping instruction
In aggregate(medv ~ rm.bin + chas, data=df, FUN=mean), medv is the value to average. rm.bin and chas define the groups. FUN=mean says calculate an average. FUN=sum would calculate a total.

### Read a linear-model coefficient
Linear regression predicts a number. A coefficient tells you how much the predicted number changes when an input increases by one unit, keeping the other inputs fixed. If price is in thousands and the coefficient is −0.178, the predicted price falls by $178.

### Keep the two regression types separate
Linear regression: the coefficient changes a predicted number, such as price. Logistic regression: the coefficient changes log-odds; exp(coefficient) gives an odds multiplier. Both describe associations, which alone do not prove cause and effect.

### Worked example
Group A values 10,20 have mean 15; group B values 30,50 have mean 40. Four rows become two group summaries. If the group sizes differ, an unweighted mean of group means need not equal the overall record-level mean.

### Try it on paper
If medv is in $1,000s and the rm coefficient is 4.2, interpret it. Does aggregate(..., FUN=sum) calculate means?

### Answer
One additional average room is associated with $4,200 higher predicted value, holding other predictors constant. FUN=sum computes group totals, not means.

### R example
```r
df$rm.bin <- round(df$rm)
aggregate(medv ~ rm.bin + chas, data=df, FUN=mean)
reg <- lm(medv ~ crim + zn + indus + chas + nox + rm + age + dis + rad, data=df)
summary(reg)
```

## 12. Read the groups R gives you
Week 12, slides 51–66

### Follow the workflow
Choose useful numerical inputs. Adjust their scales. Try different numbers of groups. Fit k-means. Then inspect who joined each group and what those groups look like. Do not accidentally use an ID or an old group label as an input.

### Read the two main results
km$cluster gives one group label per row. km$centers gives the averages describing each group. If you fitted standardized inputs, centers above 0 mean above average and centers below 0 mean below average.

### Read the pictures carefully
In a parallel-coordinates plot, each vertical line is a feature axis and each drawn path is one record. Group colors help show patterns. A PCA picture squeezes many inputs into two dimensions, so it may hide differences visible in the full data.

### Describe what was actually measured
In USArrests, UrbanPop is the percent of people living in urban areas. A low UrbanPop center means a lower urban percentage, not necessarily fewer total residents. Describe the features rather than assuming Group 1 always has a permanent meaning.

### Worked example
A center with Murder=1.1, Assault=0.9, UrbanPop=-0.8, Rape=0.7 describes relatively high arrest rates and a below-average urban population percentage. It does not establish a large total population.

### Try it on paper
What do $cluster and $centers contain? What does UrbanPop=-1.2 mean after standardization?

### Answer
$cluster is the membership vector; $centers is a matrix of cluster means. UrbanPop=-1.2 means the cluster mean is 1.2 standard deviations below the input-data mean urban percentage.

### R example
```r
X <- scale(USArrests) # built-in data: all four columns are numeric predictors
set.seed(1004)
km <- kmeans(X, centers=4, nstart=25) # multiple starts are a study extension
km$centers
km$cluster
aggregate(USArrests, by=list(cluster=km$cluster), FUN=mean)
```