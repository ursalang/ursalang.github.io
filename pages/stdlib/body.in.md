# Ursa standard library

See also:

* [JavaScript bindings](</jsbindings/index.html>)

Ursa comes with some built-in definitions:

## Information

* $run(ursa.in.py,version) is a string giving the current version of Ursa.

## Output

* $run(ursa.in.py,print) prints the given value to the output.
* $run(ursa.in.py,debug) dumps debugging information about the given value to the output.

## Math

The following basic constants and functions are available:

* $run(ursa.in.py,sqrt(x)) the square root function
* $run(ursa.in.py,pi) the value of π, 3.14159…
* $run(ursa.in.py,exp(x)) the exponential function
* $run(ursa.in.py,log(x)) the natural logarithm function
* $run(ursa.in.py,sin(x)) the sine function
* $run(ursa.in.py,cos(x)) the cosine function
* $run(ursa.in.py,tan(x)) the tangent function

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

The function $run(ursa.in.py,fs) provides basic access to the file system. Calling it with the path of a directory returns a $run(ursa.in.py,Dir) whose keys are the names of the files and subdirectories in that directory. Its methods are:

* $run(ursa.in.py,get(name)) gives the contents of a file, as an $run(ursa.in.py,Option<Str>): $run(ursa.in.py,None) if there is no such file.
* $run(ursa.in.py,dir(name)) gives a subdirectory, as a $run(ursa.in.py,Dir).
* $run(ursa.in.py,set(name\, value)) writes a file or a whole subdirectory. The value is a $run(ursa.in.py,DirValue): an enum whose variants are $run(ursa.in.py,File {contents: Str}) and $run(ursa.in.py,Subdir {entries: Map<Str\, DirValue>}).
* $run(ursa.in.py,mkdir(name)) makes an empty subdirectory, and returns it.
* $run(ursa.in.py,delete(name)) deletes a file or subdirectory.
* $run(ursa.in.py,has(name)) and $run(ursa.in.py,isDir(name)) say whether a file or subdirectory exists, and whether it is a subdirectory.
* $run(ursa.in.py,keys()) iterates over the names.
* $run(ursa.in.py,toMap()) reads the whole directory, as a $run(ursa.in.py,Map<Str\, DirValue>).

$run(ursabox.in.py){
let root = fs("/tmp/example")
root.set("hello", File {contents = "Hello, world!"})
root.set("notes", Subdir {entries = {"todo": File {contents = "Write more Ursa"}}})
}
