# Ursa standard library

See also:

* [JavaScript bindings](</jsbindings/index.html>)

Ursa comes with some built-in definitions:

## Information

* $run(ursa.in.py,version) is a string giving the current version of Ursa.

## Output

* $run(ursa.in.py,print) prints the given value to the output.
* $run(ursa.in.py,debug) dumps debugging information about the given value to the output.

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
* $run(ursa.in.py,set(name\, value)) writes a file or a whole subdirectory. The value is a $run(ursa.in.py,DirValue<T>): an enum whose variants are $run(ursa.in.py,File {contents: T}) and $run(ursa.in.py,Subdir {entries: Map<Str\, DirValue<T>>}).
* $run(ursa.in.py,mkdir(name)) makes an empty subdirectory, and returns it.
* $run(ursa.in.py,delete(name)) deletes a file or subdirectory.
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
