# Ursa standard library

See also:

* [JavaScript bindings](</jsbindings/index.html>)

Ursa comes with some built-in definitions:

## Information

* $run(ursa.in.py,version) is a string giving the current version of Ursa.

## Output

* $run(ursa.in.py,print) prints the given value to the output.
* $run(ursa.in.py,debug) dumps debugging information about the given value to the output.
* $run(ursa.in.py,write(s)) prints the string $run(ursa.in.py,s), without starting a new line after it.
* $run(ursa.in.py,writeError(s)) is the same, but writes to standard error.

## Input

These functions read standard input:

* $run(ursa.in.py,readLine()) returns the next line, without the characters that end it, as an [$run(ursa.in.py,Option<Str>)](#option-and-result): $run(ursa.in.py,None) at the end of the input.
* $run(ursa.in.py,lines()) is a [generator](</reference/index.html#generators>) that gives the remaining lines.
* $run(ursa.in.py,readAll()) returns the rest of the input, as [$run(ursa.in.py,Bytes)](</reference/index.html#bytes>).

$run(ursabox.in.py){
write("What is your name? ")
print("Hello\, " + readLine().unwrapOr("nobody") + "!")
}

It is a run-time error to read a line that is not valid UTF-8. In a web browser, there is no input, so $run(ursa.in.py,readLine()) returns $run(ursa.in.py,None).

## Math

The following basic constants and functions are available. They all use the type [$run(ursa.in.py,Float)](</reference/index.html#numbers>):

* $run(ursa.in.py,sqrt(x)) the square root function
* $run(ursa.in.py,pi) the value of π, 3.14159…
* $run(ursa.in.py,infinity) infinity
* $run(ursa.in.py,exp(x)) the exponential function
* $run(ursa.in.py,log(x)) the natural logarithm function
* $run(ursa.in.py,sin(x)) the sine function
* $run(ursa.in.py,cos(x)) the cosine function
* $run(ursa.in.py,tan(x)) the tangent function
* $run(ursa.in.py,asin(x)), $run(ursa.in.py,acos(x)) and $run(ursa.in.py,atan(x)) the inverses of the sine, cosine and tangent functions
* $run(ursa.in.py,atan2(y\, x)) the angle from the positive x axis to the point (x, y), from −π to π
* $run(ursa.in.py,sinh(x)), $run(ursa.in.py,cosh(x)) and $run(ursa.in.py,tanh(x)) the hyperbolic sine, cosine and tangent functions

Angles are in radians.

The result of each function, and of $run(ursa.in.py,**) on $run(ursa.in.py,Float)s, is the $run(ursa.in.py,Float) nearest to the exact answer, so programs give the same results on every platform.

## Random numbers

* $run(ursa.in.py,random()) returns a random $run(ursa.in.py,Float) from 0 up to, but not including, 1.
* $run(ursa.in.py,randomInt(n)) returns a random whole number from 0 to $run(ursa.in.py,n - 1), as a $run(ursa.in.py,Num).
* $run(ursa.in.py,randomSeed(n)) makes the random numbers that follow depend only on the whole number $run(ursa.in.py,n), so that a program does the same each time it is run.

The [list](</reference/index.html#list>) method $run(ursa.in.py,shuffle()) puts a list in a random order.

$run(ursabox.in.py){
randomInt(6) + 1 // roll a die
["heads"\, "tails"].get(randomInt(2)) // toss a coin
}

These numbers are not suitable for passwords, or for anything else that must be kept secret.

## Lists

$run(ursa.in.py,repeat(n\, x)) returns a list of $run(ursa.in.py,n) copies of the value $run(ursa.in.py,x). (They are all the same value: if it is a list, for example, changing one changes them all.)

## Utilities

The [generator](</reference/index.html#generators>) $run(ursa.in.py,range) is provided. $run(ursa.in.py,range(n)) generates the integers from 0 to $run(ursa.in.py,n - 1).

## Time

* $run(ursa.in.py,sleep(ms)) waits for the given number of milliseconds.
* $run(ursa.in.py,now()) returns the time in milliseconds since the start of 1970 (UTC), as a $run(ursa.in.py,Num).
* $run(ursa.in.py,clock()) returns a time in milliseconds, as a $run(ursa.in.py,Float), for measuring how long something takes. It is more precise than $run(ursa.in.py,now()), and is not affected if the computer’s clock is changed. Only the difference between two such times is meaningful.

$run(ursabox.in.py){
let start = clock()
sleep(100)
clock() - start // a little more than 100
}

## System

* $run(ursa.in.py,exit(status)) ends the program with the given exit status, a whole number from 0 to 255. By convention, 0 means success. In interactive mode, it ends the session.
* $run(ursa.in.py,env(name)) returns the value of an environment variable, as an [$run(ursa.in.py,Option<Str>)](#option-and-result): $run(ursa.in.py,None) if it is not set.
* $run(ursa.in.py,hostname()) returns the name of the computer.
* $run(ursa.in.py,isTerminal(n)) says whether standard input (if $run(ursa.in.py,n) is 0), standard output (1) or standard error (2) is a terminal.
* $run(ursa.in.py,terminalSize()) returns a list of the numbers of columns and rows of the terminal, as an [$run(ursa.in.py,Option<List<Num>>)](#option-and-result): $run(ursa.in.py,None) if standard output is not a terminal.

In a web browser, $run(ursa.in.py,exit) is a run-time error, there are no environment variables, and nothing is a terminal.

## Option and Result

Two generic [enums](</reference/index.html#enums>) are built in:

* $run(ursa.in.py,Option<T>) is a value that may be missing: either $run(ursa.in.py,Some {value = x}) or $run(ursa.in.py,None). Its methods are $run(ursa.in.py,isSome()), $run(ursa.in.py,isNone()), and $run(ursa.in.py,unwrapOr(d)), which gives the value if there is one, and otherwise $run(ursa.in.py,d).
* $run(ursa.in.py,Result<T\, E>) is the result of an operation that may fail: either $run(ursa.in.py,Ok {value = x}) or $run(ursa.in.py,Err {error = e}). Its methods are $run(ursa.in.py,isOk()), $run(ursa.in.py,isErr()), and $run(ursa.in.py,unwrapOr(d)).

$run(ursabox.in.py){
let half = fn(n: Num): Option<Num> { if n % 2 == 0 { Some {value = n / 2} } else { None } }
match half(6) { Some { value } => value; None => 0 } // value: 3
half(5).unwrapOr(0) // value: 0
}

## File system access

The function $run(ursa.in.py,fs) provides basic access to the file system. Calling it with the path of a directory returns a $run(ursa.in.py,Dir<Str>) whose keys are the names of the files and subdirectories in that directory. The contents of its files are strings, encoded as UTF-8. The methods of a $run(ursa.in.py,Dir<T>) are:

* $run(ursa.in.py,get(name)) gives the contents of a file, as an $run(ursa.in.py,Option<T>): $run(ursa.in.py,None) if there is no such file.
* $run(ursa.in.py,dir(name)) gives a subdirectory, as a $run(ursa.in.py,Dir<T>).
* $run(ursa.in.py,set(name\, value)) writes a file or a whole subdirectory, and returns $run(ursa.in.py,void). $run(ursa.in.py,value) is a $run(ursa.in.py,DirValue<T>): an enum whose variants are $run(ursa.in.py,File {contents: T}) and $run(ursa.in.py,Subdir {entries: Map<Str\, DirValue<T>>}).
* $run(ursa.in.py,lines(name)) iterates over the lines of a file, without the characters that end them, as values of type $run(ursa.in.py,T). Unlike $run(ursa.in.py,get), it does not read the whole file at once. It is a run-time error if there is no such file.
* $run(ursa.in.py,mkdir(name)) makes an empty subdirectory, and returns it.
* $run(ursa.in.py,delete(name)) deletes a file or subdirectory, and returns $run(ursa.in.py,true) if there was one, and $run(ursa.in.py,false) otherwise.
* $run(ursa.in.py,rename(from\, to)) changes the name of a file or subdirectory, replacing any that already has the new name.
* $run(ursa.in.py,modified(name)) gives the time when a file or subdirectory was last changed, in milliseconds since the start of 1970 (UTC), as an $run(ursa.in.py,Option<Num>): $run(ursa.in.py,None) if there is none.
* $run(ursa.in.py,has(name)) and $run(ursa.in.py,isDir(name)) say whether a file or subdirectory exists, and whether it is a subdirectory.
* $run(ursa.in.py,keys()) iterates over the names.
* $run(ursa.in.py,toMap()) reads the whole directory, as a $run(ursa.in.py,Map<Str\, DirValue<T>>).
* $run(ursa.in.py,path()) gives the absolute path of the directory, as a $run(ursa.in.py,Str).
* $run(ursa.in.py,bytes()) gives a $run(ursa.in.py,Dir<Bytes>) for the same directory, whose files’ contents are [byte strings](</reference/index.html#bytes>).

$run(ursabox.in.py){
let root = fs("/tmp/example")
root.set("hello", File {contents = "Hello, world!"})
root.set("notes", Subdir {entries = {"todo": File {contents = "Write more Ursa"}}})
}

It is a run-time error to read a file as a string if it is not valid UTF-8. Use $run(ursa.in.py,bytes()) for binary files:

$run(ursabox.in.py){
let bin = fs("/tmp/example").bytes()
bin.set("data", File {contents = b"\x00\xff"})
bin.get("data").unwrapOr(b"").len() // value: 2
}

The function $run(ursa.in.py,tempDir()) makes an empty directory in the system’s directory for temporary files, and returns it as a $run(ursa.in.py,Dir<Str>). The directory and its contents are deleted when the task that made it ends: for a program that does not use $run(ursa.in.py,launch), that is when the program ends, even if it is stopped by an error or by Ctrl-C. In interactive mode, a directory made at the top level lasts until the end of the session. It is a run-time error to use a directory that has been deleted.

$run(ursabox.in.py){
let work = tempDir()
work.set("draft", File {contents = "Once upon a time"})
fs(work.path()).has("draft") // value: true
}
