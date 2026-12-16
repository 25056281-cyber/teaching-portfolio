# Run from cases/. UCI Wine, Aeberhard & Forina, DOI 10.24432/C5PC7J
library(jsonlite)
x <- 10^-(1:6)
print(data.frame(x, error=(log1p(x)-x)/x^2))
set.seed(2026)
A <- sample(0:1,100000,TRUE)==1
B <- sample(0:1,100000,TRUE)==1
C <- A==B
print(c(AB=mean(A&B),AC=mean(A&C),BC=mean(B&C),ABC=mean(A&B&C)))
power <- function(n,a,delta) pnorm(sqrt(n)*delta-qnorm(1-a))
print(power(c(10,30,60),.05,.4))
url <- "https://archive.ics.uci.edu/ml/machine-learning-databases/wine/wine.data"
X <- read.csv(if(file.exists("../../制作源文件/wine.data")) "../../制作源文件/wine.data" else url,header=FALSE)[,-1]
stopifnot(identical(dim(X),c(178L,13L)))
pc <- function(s) {
 fit <- prcomp(X,center=TRUE,scale.=s)
 v <- 100*fit$sdev^2/sum(fit$sdev^2)
 print(round(v[1:4],3))
 print(which.max(abs(fit$rotation[,1])))
 list(v=v,score=fit$x[,1:2])
}
raw <- pc(FALSE)
std <- pc(TRUE)
writeLines(paste0("const wine=",toJSON(list(raw=raw,std=std),digits=6),";"),"wine.js")
for(n in c(10,30,60)){
 d <- seq(-.4,1,length.out=141)
 write.table(cbind(d,power(n,.05,d)),paste0("curve",n,".dat"),row.names=FALSE,col.names=FALSE)
}
write.table(cbind(1:13,raw$v,std$v),"pc.dat",row.names=FALSE,col.names=FALSE)

