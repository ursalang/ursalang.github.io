# Ursa language reference

See also:

* The [grammar](https://github.com/ursalang/ursa/blob/main/src/ursa/ursa.ohm) (made for [Ohm](https://ohmjs.org/))
* The [standard library](</stdlib/index.html>)
* The [test samples](https://github.com/ursalang/ursa/tree/main/test)
* The [Rosetta Code examples](https://rosettacode.org/wiki/Category:Ursalang)


## Introduction

Ursa is a language that is designed to look familiar to users of mainstream languages circa 2020. It is an imperative functional language that will offer static type checking and a class system that will have a circa 2000 feel. It will come with a standard library that offers file system and network access, keyboard and mouse interaction, and basic sound and graphics support.

Once it reaches maturity, it is intended to remain stable for a long time; colloquially, there will be no version 2.0. However, it has not been thoroughly designed in advance, and until it reaches version 1.0, its design is subject to change.

The rest of this document will become the language reference.


## Language basics

Ursa is a functional language: the basic syntactic unit is the *expression*. Every expression evaluates to some value.


## Comments

<p>Comments come in two flavours: single-line comments start with $run(ursa.in.py,//), and continue until the end of the line. Comments delimited with $run(ursa.in.py,/*…*/) may span multiple lines, and may be nested.</p>


## Identifiers

Identifiers, or symbols, consist of a letter or underscore followed by zero or more letters, digits and underscores. The definition of “letter” and “digit” have not yet been made precise.

$run(ursabox.in.py){
abc
_
_12
sh33p
}


## Built-in data types

The following data types are built in:

### $run(ursa.in.py,void)

The only value of the type $run(ursa.in.py,Void), used as the value of expressions that have no other natural value. (A value that may be missing is an [$run(ursa.in.py,Option)](#option) instead.) It has the following methods:

* $run(ursa.in.py,equals)
* $run(ursa.in.py,notEquals)

These are also available as [operators](#operators).

### Boolean

This consists of the constants $run(ursa.in.py,true) and $run(ursa.in.py,false). It has the following methods:

* $run(ursa.in.py,equals)
* $run(ursa.in.py,notEquals)
* $run(ursa.in.py,not)

These are also available as [operators](#operators).

The method $run(ursa.in.py,toString()) returns $run(ursa.in.py,"true") or $run(ursa.in.py,"false").

<h3 id="numbers">Number</h3>

There are two main types of number: $run(ursa.in.py,Num), whose values are exact, and $run(ursa.in.py,Float), whose values are approximate, but take a fixed amount of time and memory. There are also [sized numbers](#sized-numbers), such as $run(ursa.in.py,Int32), and [complex numbers](#complex).

#### Num

A $run(ursa.in.py,Num) is any whole number or fraction, of any size. Arithmetic is exact:

$run(ursabox.in.py){
0.1 + 0.2 == 0.3 // value: true
1 / 3 // value: 1/3
1 / 3 * 3 // value: 1
2 ** 100 // value: 1267650600228229401496703205376
}

Numbers can be written in decimal, optionally with a fractional part and an exponent, or, for whole numbers, in hexadecimal or binary:

$run(ursabox.in.py){
42
-1
0.25
1.5e-3 // value: 0.0015
0xff // value: 255
0b101 // value: 5
}

It has the following methods:

* $run(ursa.in.py,equals)
* $run(ursa.in.py,notEquals)
* $run(ursa.in.py,toString([base])) returns the number as a string in the given base, from 2 to 36, or, if it is omitted, in base 10: a decimal if that is exact, as in $run(ursa.in.py,"0.125"), and otherwise a fraction, as in $run(ursa.in.py,"1/3"). In other bases, a number that is not whole is always a fraction.
* $run(ursa.in.py,toFixed(digits)) returns a string giving the number, rounded to $run(ursa.in.py,digits) digits after the decimal point. It is a run-time error if $run(ursa.in.py,digits) is not a whole number from 0 to 100.
* $run(ursa.in.py,toFloat) returns the nearest $run(ursa.in.py,Float).
* $run(ursa.in.py,isWhole) says whether the number is a whole number.
* $run(ursa.in.py,abs) returns the absolute value.
* $run(ursa.in.py,min(n)) and $run(ursa.in.py,max(n)) return the smaller and the larger of the number and $run(ursa.in.py,n).
* $run(ursa.in.py,gcd(n)) returns the greatest common divisor of the number and $run(ursa.in.py,n), which must be whole numbers.
* $run(ursa.in.py,floor) rounds down to a whole number, $run(ursa.in.py,ceil) rounds up, $run(ursa.in.py,trunc) rounds towards zero, and $run(ursa.in.py,round) rounds to the nearest, or, halfway between two, away from zero.
* $run(ursa.in.py,pos)
* $run(ursa.in.py,neg)
* $run(ursa.in.py,bitwiseNot)
* $run(ursa.in.py,lt)
* $run(ursa.in.py,leq)
* $run(ursa.in.py,gt)
* $run(ursa.in.py,geq)
* $run(ursa.in.py,add)
* $run(ursa.in.py,sub)
* $run(ursa.in.py,mul)
* $run(ursa.in.py,div)
* $run(ursa.in.py,mod)
* $run(ursa.in.py,exp)
* $run(ursa.in.py,bitwiseAnd)
* $run(ursa.in.py,bitwiseOr)
* $run(ursa.in.py,bitwiseXor)
* $run(ursa.in.py,shiftLeft)
* $run(ursa.in.py,shiftRight)

The methods that have no description are also available as [operators](#operators).

It is a run-time error to divide by zero, or to raise a number to a power that is not a whole number. The bitwise operations need whole numbers, and treat a negative number as if it had an unlimited number of 1 bits on the left.

The remainder of a division has the same sign as the number that is divided.

#### Float

A $run(ursa.in.py,Float) is a 64-bit floating-point number, as in many other languages. As well as numbers, there are infinities, and values that are “not a number” (NaN), which are the results of operations such as dividing zero by zero.

Use $run(ursa.in.py,Float) instead of $run(ursa.in.py,Num) for:

* square roots, logarithms, trigonometry and so on: the [mathematical functions](</stdlib/index.html#math>) take and return $run(ursa.in.py,Float)s;
* long calculations with fractions. The numerator and denominator of a $run(ursa.in.py,Num) can get longer at each step: for example, repeatedly squaring a fraction doubles their length each time, and the program soon becomes very slow.

A number in a program is a $run(ursa.in.py,Float) if one is needed there; otherwise, it is a $run(ursa.in.py,Num). No other values are converted automatically: use $run(ursa.in.py,toFloat) and $run(ursa.in.py,toNum).

$run(ursabox.in.py){
let x: Float = 2
x / 3 // value: 0.6666666666666666
let n = 2
n.toFloat() * x // value: 4
sqrt(n) // error: a Num is not a Float
}

$run(ursa.in.py,Float) has the same methods as $run(ursa.in.py,Num), except for $run(ursa.in.py,toFloat), $run(ursa.in.py,isWhole), $run(ursa.in.py,gcd) and the bitwise operations; $run(ursa.in.py,toFixed) still takes a $run(ursa.in.py,Num), and $run(ursa.in.py,toString) has no base. Also:

* $run(ursa.in.py,toNum) returns the exact value as a $run(ursa.in.py,Num). It is a run-time error if the value is infinite or NaN.
* $run(ursa.in.py,isNan) says whether the value is NaN.
* $run(ursa.in.py,isFinite) says whether the value is neither infinite nor NaN.

It is a run-time error to compare a NaN with anything, even with $run(ursa.in.py,==).

<h4 id="sized-numbers">Sized numbers</h4>

These types hold numbers of a fixed size, as in many other languages. They are useful for arithmetic that wraps around, as in hash functions, for working on bits, and where speed matters:

* $run(ursa.in.py,Int8), $run(ursa.in.py,Int16), $run(ursa.in.py,Int32) and $run(ursa.in.py,Int64) are whole numbers of 8, 16, 32 or 64 bits, which may be negative;
* $run(ursa.in.py,UInt8), $run(ursa.in.py,UInt16), $run(ursa.in.py,UInt32) and $run(ursa.in.py,UInt64) are the same, but may not be negative, so their greatest values are about twice as large;
* $run(ursa.in.py,Float32) is a 32-bit floating-point number. It is less precise than a $run(ursa.in.py,Float).

As with $run(ursa.in.py,Float), a number in a program has one of these types if it is needed there, but no other values are converted automatically. It is an error if the number does not fit. In arithmetic on numbers written in the program that gives a sized whole number, only the result must fit.

$run(ursabox.in.py){
let x: UInt8 = 2 ** 8 - 1
x // value: 255
x - 5 // value: 250
let n = 5
x - n.toUInt8() // value: 250
x + 1 // error: 256 does not fit in a UInt8
}

Every type of number has methods to convert to each of the others: $run(ursa.in.py,toNum), $run(ursa.in.py,toFloat), $run(ursa.in.py,toFloat32), $run(ursa.in.py,toInt8), $run(ursa.in.py,toInt16), $run(ursa.in.py,toInt32), $run(ursa.in.py,toInt64), $run(ursa.in.py,toUInt8), $run(ursa.in.py,toUInt16), $run(ursa.in.py,toUInt32) and $run(ursa.in.py,toUInt64). Converting to a sized whole number is a run-time error if the value is not a whole number, or does not fit; use a method such as $run(ursa.in.py,round) first if necessary. Converting to $run(ursa.in.py,Float) or $run(ursa.in.py,Float32) gives the nearest value.

$run(ursa.in.py,Float32) has the same methods as $run(ursa.in.py,Float). The sized whole numbers have the same methods as $run(ursa.in.py,Num), except for $run(ursa.in.py,toFixed), $run(ursa.in.py,isWhole), $run(ursa.in.py,floor), $run(ursa.in.py,ceil), $run(ursa.in.py,trunc) and $run(ursa.in.py,round). There are some differences:

* It is a run-time error if the result does not fit in the type, even for $run(ursa.in.py,<<).
* Division drops any fraction, that is, it rounds towards zero.
* It is a run-time error to raise a number to a negative power.

They also have methods whose results wrap around, that is, which only keep as many of the lowest bits as the type has: $run(ursa.in.py,wrappingAdd(n)), $run(ursa.in.py,wrappingSub(n)), $run(ursa.in.py,wrappingMul(n)), $run(ursa.in.py,wrappingNeg) and $run(ursa.in.py,wrappingShiftLeft(n)).

The method $run(ursa.in.py,shiftRightLogical), which is also available as the operator $run(ursa.in.py,>>>), shifts the number’s bits right, and fills the space on the left with 0 bits, even if the number is negative. (For numbers that are not negative, it is the same as $run(ursa.in.py,>>).)

$run(ursabox.in.py){
let a: Int8 = 127
a.wrappingAdd(1) // value: -128
let b: Int32 = -1
b >> 28 // value: -1
b >>> 28 // value: 15
}

<h4 id="complex">Complex numbers</h4>

The type $run(ursa.in.py,Complex<T>) is of complex numbers whose real and imaginary parts are of type $run(ursa.in.py,T): usually $run(ursa.in.py,Num), for exact arithmetic, or $run(ursa.in.py,Float), but they may be of any type that has [arithmetic](#arithmetic), such as $run(ursa.in.py,Int32). An imaginary number is written as a decimal number followed by $run(ursa.in.py,i):

$run(ursabox.in.py){
let z = 3 + 4i // z is a Complex<Num>
z * z // value: -7 + 24i
1 / z // value: 0.12 - 0.16i
z.re + z.im // value: 7
}

Like other numbers in a program, imaginary numbers take their type from their context, and a number in a program is a complex number if one is needed there. Other values are not converted, so make a complex number from its parts with a struct literal:

$run(ursabox.in.py){
let w: Complex<Float> = 3 + 4i
w.abs() // value: 5
let x = 3
x + 4i // error: a Num is not a Complex<Num>
Complex {re = x; im = 4} // value: 3 + 4i
}

$run(ursa.in.py,Complex) is a [struct](#structs) with members $run(ursa.in.py,re) and $run(ursa.in.py,im). It has the operators $run(ursa.in.py,+), $run(ursa.in.py,-), $run(ursa.in.py,*), $run(ursa.in.py,/), $run(ursa.in.py,==) and $run(ursa.in.py,!=), but not the others: in particular, complex numbers have no order. It also has the following methods:

* $run(ursa.in.py,conj) returns the complex conjugate.
* $run(ursa.in.py,norm) returns the square of the absolute value, as a $run(ursa.in.py,T).
* $run(ursa.in.py,toString) returns the number as a string, as in $run(ursa.in.py,"3 + 4i").
* $run(ursa.in.py,abs) returns the absolute value, and $run(ursa.in.py,arg) the angle in radians, from −π to π. They are only for $run(ursa.in.py,Complex<Float>).

<h3 id="string">String</h3>

Unicode strings. (For strings of bytes, see [Bytes](#bytes).)
For now, the same as JavaScript’s, but must be delimited with double quotes. JavaScript-style escapes are permitted.

$run(ursabox.in.py){
"abc"
"☺"
"\u2028"
}

A string is a sequence of characters, where a character is what a reader sees as one: an [extended grapheme cluster](https://www.unicode.org/reports/tr29/), as defined by Unicode. So a letter with a separate accent, a flag, or an emoji made of several others, is one character, even though it has several code points; and so is a carriage return followed by a line feed. All lengths and indices are in characters.

$run(ursabox.in.py){
"🇬🇧 flag".len() // value: 6
"🇬🇧 flag".get(0) // value: "🇬🇧"
}

Strings have the following methods available as [operators](#operators):

* $run(ursa.in.py,add) (concatenation)
* $run(ursa.in.py,equals)
* $run(ursa.in.py,notEquals)
* $run(ursa.in.py,lt)
* $run(ursa.in.py,leq)
* $run(ursa.in.py,gt)
* $run(ursa.in.py,geq)

Strings are compared by the values of their UTF-16 code units, so all the capital letters from A to Z come before the small letters.

The following methods are also available:

* $run(ursa.in.py,len()) returns the number of characters in the string.
* $run(ursa.in.py,get(n)) returns the $run(ursa.in.py,n)th character of the string (0-indexed). It is a run-time error if $run(ursa.in.py,n) is not a valid index.
* $run(ursa.in.py,iter()) returns an iterator for the characters of the string.
* $run(ursa.in.py,slice([from[\, to]])) returns the characters from $run(ursa.in.py,from) inclusive to $run(ursa.in.py,to) exclusive. The arguments may be omitted, as for a [list](#list). A negative argument counts from the end of the string.
* $run(ursa.in.py,find(s)) returns the index of the first place where the string contains $run(ursa.in.py,s), as an [$run(ursa.in.py,Option)](#option): $run(ursa.in.py,None) if it does not contain it.
* $run(ursa.in.py,contains(s)), $run(ursa.in.py,startsWith(s)) and $run(ursa.in.py,endsWith(s)) say whether the string contains $run(ursa.in.py,s), starts with it, or ends with it. Like $run(ursa.in.py,find), they only look for whole characters: $run(ursa.in.py,"é") does not contain $run(ursa.in.py,"e"), even if its accent is a separate code point.
* $run(ursa.in.py,split(sep)) returns a list of sub-strings separated by the string $run(ursa.in.py,sep). If $run(ursa.in.py,sep) is empty, it returns a list of the characters.
* $run(ursa.in.py,lower()) and $run(ursa.in.py,upper()) return the string in lower and upper case.
* $run(ursa.in.py,reverse()) returns the characters in reverse order.
* $run(ursa.in.py,padStart(width[\, pad])) returns the string with copies of the string $run(ursa.in.py,pad) added at the start to make its length $run(ursa.in.py,width). If $run(ursa.in.py,pad) is omitted, spaces are added. A string that is already long enough is not changed.
* $run(ursa.in.py,padEnd(width[\, pad])) is the same, but adds to the end of the string.
* $run(ursa.in.py,toNum([base])) converts the string to a $run(ursa.in.py,Num), as an [$run(ursa.in.py,Option)](#option): $run(ursa.in.py,None) if it is not a number. The string may be anything that $run(ursa.in.py,toString) returns, in the given base, from 2 to 36, or, if it is omitted, in base 10, in which it may also have an exponent. There may be a sign, but no spaces.
* $run(ursa.in.py,code()) returns the first code point of the string. It is a run-time error if the string is empty.
* $run(ursa.in.py,toBytes()) returns the UTF-8 encoding of the string, as [Bytes](#bytes).

The function $run(ursa.in.py,Str.char(code)) returns the character with the given code point:

$run(ursabox.in.py){
"a".code() // value: 97
Str.char(97) // value: "a"
"1.5".toNum().unwrapOr(0) * 2 // value: 3
"ff".toNum(16).unwrapOr(0) // value: 255
}

<h3 id="bytes">Bytes</h3>

Byte strings: sequences of numbers from 0 to 255. Like strings, they cannot be changed.

Byte strings are written like strings, with a $run(ursa.in.py,b) before the opening quote. They may contain only ASCII characters and escapes; `\xHH` is the byte whose hexadecimal value is `HH`, and `\u` escapes are not allowed:

$run(ursabox.in.py){
b"GIF89a"
b"\x89PNG\r\n"
}

The function $run(ursa.in.py,bytes(l)) makes a byte string from a list of numbers. It is a run-time error if any of them is not a whole number from 0 to 255.

Byte strings have the following methods available as [operators](#operators):

* $run(ursa.in.py,add) (concatenation)
* $run(ursa.in.py,equals)
* $run(ursa.in.py,notEquals)

The following methods are also available:

* $run(ursa.in.py,len()) returns the number of bytes.
* $run(ursa.in.py,get(n)) returns the $run(ursa.in.py,n)th byte (0-indexed), as a number. It is a run-time error if $run(ursa.in.py,n) is not a valid index.
* $run(ursa.in.py,slice([from[\, to]])) returns the bytes from $run(ursa.in.py,from) inclusive to $run(ursa.in.py,to) exclusive. The arguments may be omitted, as for a [list](#list).
* $run(ursa.in.py,iter()) returns an iterator for the bytes, as numbers.
* $run(ursa.in.py,toStr()) decodes the bytes as UTF-8. It returns an [$run(ursa.in.py,Option)](#option): $run(ursa.in.py,None) if they are not valid UTF-8.

$run(ursabox.in.py){
bytes([104\, 105]) == b"hi" // value: true
"é".toBytes().len() // value: 2
b"\xff".toStr().isNone() // value: true
}

<h3 id="list">List</h3>

Lists of values, which must all have the same type. (In relaxed mode, they may have different types.)

List literals are written between square brackets, with list items separated by commas:

$run(ursabox.in.py){
[1\, 2\, 3]
["hello"\, "goodbye"]
}

Lists may be indexed (indices start at 0) and their length taken:

$run(ursabox.in.py){
[1\, 2\, 3].get(1) // 2
[1\, 2].len() // 2
}

Lists have the following methods:

* $run(ursa.in.py,len()) returns the number of elements in the list.
* $run(ursa.in.py,get(n)) returns the $run(ursa.in.py,n)th element of the list. It is a run-time error if $run(ursa.in.py,n) is not a valid index.
* $run(ursa.in.py,set(n, v)) sets the $run(ursa.in.py,n)th element of the list to value $run(ursa.in.py,v), and returns $run(ursa.in.py,void). The list must already contain at least $run(ursa.in.py,n) values; otherwise, it is a run-time error.
* $run(ursa.in.py,push(v)) adds the value $run(ursa.in.py,v) to the end of the list, and returns $run(ursa.in.py,void).
* $run(ursa.in.py,pop()) removes the last value from the list, and returns it as an [$run(ursa.in.py,Option)](#option): $run(ursa.in.py,Some {value}), or $run(ursa.in.py,None) if the list is empty.
* $run(ursa.in.py,slice([from[\, to]])) returns a new list consisting of the items from $run(ursa.in.py,from) inclusive to $run(ursa.in.py,to) exclusive. If $run(ursa.in.py,to) is omitted, items to the end of the original list are included in the new one. If $run(ursa.in.py,from) is also omitted, the entire list is copied.
* $run(ursa.in.py,iter()) returns an iterator (see [Iterators](#iterators)) that gives the list elements in order.
* $run(ursa.in.py,sorted()) returns a new list with the elements sorted in ascending order. Numbers are sorted numerically; other values are sorted as strings.
* $run(ursa.in.py,sortedBy(isLess)) returns a new list with the elements sorted by the function $run(ursa.in.py,isLess(x\, y)), which says whether $run(ursa.in.py,x) should come before $run(ursa.in.py,y). Elements neither of which should come before the other stay in the same order.
* $run(ursa.in.py,concat(l)) returns a new list with the elements of the list followed by those of $run(ursa.in.py,l). It is also available as the [operator](#operators) $run(ursa.in.py,+).
* $run(ursa.in.py,reverse()) returns a new list with the elements in reverse order.
* $run(ursa.in.py,shuffle()) returns a new list with the elements in a random order.
* $run(ursa.in.py,map(f)) returns a new list of the results of calling the function $run(ursa.in.py,f) on each element.
* $run(ursa.in.py,filter(f)) returns a new list of the elements for which the function $run(ursa.in.py,f) returns $run(ursa.in.py,true).
* $run(ursa.in.py,join(sep)) returns a string consisting of the elements of the list separated by the string $run(ursa.in.py,sep).

Here is an example that uses $run(ursa.in.py,iter):

$run(ursabox.in.py){
for e in [1\, 2\, 3].iter() { print(e) }
}

This example changes a list:

$run(ursabox.in.py){
let l = [1\, 2\, 3]
l.set(1\, 4)
l.push(5)
l // value: [1, 4, 3, 5]
}

These examples use methods that take a function:

$run(ursabox.in.py){
[1\, 2\, 3].map(fn(x) { x * x }) // value: [1, 4, 9]
[1\, 2\, 3].filter(fn(x) { x > 1 }) // value: [2, 3]
["pear"\, "fig"].sortedBy(fn(s\, t) { s.len() < t.len() }) // value: ["fig", "pear"]
}

The function $run(ursa.in.py,repeat) makes a list of copies of a value: see the [standard library](</stdlib/index.html#lists>).

<h3 id="map">Map</h3>

Maps from keys to values. The keys must all have the same type, and so must the values. (In relaxed mode, they may have different types.)

Map literals are written between braces, with the key and value separated by a colon, and key–value pairs separated by commas:

$run(ursabox.in.py){
{"a": 1\, "b": 2\, "c": 3}
{1: "a"\, 2: "hello"}
}

Maps may be indexed. Note the last example: two lists with identical contents are not the same value!

$run(ursabox.in.py){
{"a": 1\, "b": 2\, "c": 3}.get("a") // Some {value = 1}
{"a": 1\, "b": 2\, "c": 3}.get("d") // None
{[1\, 2\, 3]: "a"}.get([1\, 2\, 3]) // None
}

The following methods are available:

* $run(ursa.in.py,get(k)) returns the value corresponding to key $run(ursa.in.py,k), as an [$run(ursa.in.py,Option)](#option): $run(ursa.in.py,Some {value}), or $run(ursa.in.py,None) if no such key exists.
* $run(ursa.in.py,set(k\, v)) sets key $run(ursa.in.py,k) to value $run(ursa.in.py,v), and returns $run(ursa.in.py,void).
* $run(ursa.in.py,delete(k)) removes the entry for key ${k}, if any, and returns $run(ursa.in.py,void).
* $run(ursa.in.py,has(k)) returns $run(ursa.in.py,true) if the map contains key ${k}, and $run(ursa.in.py,false) otherwise.
* $run(ursa.in.py,iter()) returns an iterator (see [Iterators](#iterators)) that gives a list of each key–value pair, in insertion order.
* $run(ursa.in.py,keys()) returns an iterator over the keys, in insertion order.
* $run(ursa.in.py,values()) returns an iterator over the values, in insertion order.

<h3 id="option">Option</h3>

A value that may be missing has the type $run(ursa.in.py,Option<T>): it is either $run(ursa.in.py,Some {value}) or $run(ursa.in.py,None). Use [$run(ursa.in.py,match)](#match) or [$run(ursa.in.py,is)](#is) to find out which, or $run(ursa.in.py,unwrapOr) to give a default:

$run(ursabox.in.py){
let counts = {"a": 1}
counts.get("a").unwrapOr(0) // value: 1
match counts.get("b") {
    Some { value } => value
    None => 0
} // value: 0
}

$run(ursa.in.py,Option) is an [enum](#enums) that is described in the [standard library](</stdlib/index.html>).

### Structs and enums

Programs may declare their own types: see [Structs and traits](#structs) and [Enums](#enums).

### Function

Functions are first-class. See the next section for more details.

<h3 id="types">Types</h3>

Ursa is statically typed: the types of expressions are checked before a program is run. Types are mostly inferred, but they may be declared with annotations. A function's parameters and its result may be annotated:

$run(ursabox.in.py){
let inc = fn(x: Num): Num { x + 1 }
}

The built-in types include $run(ursa.in.py,Void), $run(ursa.in.py,Bool), $run(ursa.in.py,Num), $run(ursa.in.py,Float), the [sized numbers](#sized-numbers), $run(ursa.in.py,Str), $run(ursa.in.py,Bytes), $run(ursa.in.py,List<T>), $run(ursa.in.py,Map<K\, V>) and $run(ursa.in.py,Option<T>). Function types are written like function headings, as in $run(ursa.in.py,fn(x: Num): Num). Every parameter in a function type must have both a name and a type.

Constants and variables may also be annotated, as may any expression, if the expression and its annotation are put in parentheses:

$run(ursabox.in.py){
let greeting: Str = "hello"
var total: Num = 0
let empty: List<Num> = []
(None: Option<Num>)
}

An annotation is needed where a type cannot be inferred, as for $run(ursa.in.py,empty) above if it is never used as a list of numbers. It also allows values of different types that implement the same [trait](#traits) to be used together: a variable annotated with the trait may be assigned any of them.

An annotated constant has just the type it is given, even if its value is a generic function. An annotation is not a conversion: the value must already have the type, or implement it if it is a trait. In relaxed mode, a value of type $run(ursa.in.py,Any) is not checked.

Functions may be generic: their type parameters are given in angle brackets after $run(ursa.in.py,fn), and may be bounded by a [trait](#traits):

$run(ursabox.in.py){
let id = fn<T>(x: T): T { x }
}

In the body of the function, nothing is known about the type for which a type parameter stands except its bound, so values of that type have only the bound's methods:

$run(ursabox.in.py){
let double = fn<T: Num>(x: T): Num { x * 2 } // error without the bound: T might not be Num
}

Struct members (see [Structs and traits](#structs)) may also be annotated with their types.

The type $run(ursa.in.py,Any), which matches any value, is only allowed when type checking is relaxed (with the `--relaxed` option).

## Code

Ursa expressions combine the built-in data types above with operators, control-flow primitives, and functions.

### Sequences

Expressions may be combined into a sequence by separating them with semi-colons. The value of a sequence is that of its last expression:

$run(ursabox.in.py){
let x = 1; print(x); x + 2 // value: 3
}

The other expressions may not have a value, unless it is [discarded on purpose](#used-values).

Semi-colons may usually be omitted at the end of a line.

### Blocks

A block is a sequence written in curly braces. Blocks are used to clarify the syntax.

### Declarations

Constants are declared with $run(ursa.in.py,let) and variables with $run(ursa.in.py,var). Declarations must include an initial value:

$run(ursabox.in.py){
let n = 3
let s = "hello"
let l = [1\, 2\, 3]
var total = 0
}

The value of a declaration expression is the value of its right-hand side. The scope of the identifier includes the initializer; this makes it easy to define recursive functions. On the other hand, the following is not allowed:

$run(ursabox.in.py){
let x = 1     // x is 1
let x = x + 1
}

The second $run(ursa.in.py,let) redeclares $run(ursa.in.py,x), and since $run(ursa.in.py,x) has not yet been given a value when the $run(ursa.in.py,x) on the right-hand side is evaluated, an error will result.

Simultaneous declarations may be made, separated by $run(ursa.in.py,and), which allows mutually-recursive functions to be written easily.

$run(ursabox.in.py){
let a = 3 and let b = 4
}

<h3 id="operators">Operators</h3>

The following operators are available. They are given in decreasing order of precedence.

#### Unary operators

* $run(ursa.in.py,not) logical not
* $run(ursa.in.py,~) bitwise not
* $run(ursa.in.py,+) the identity operation on numbers
* $run(ursa.in.py,-) negation

#### Binary operators

* $run(ursa.in.py,**) exponentiation
* $run(ursa.in.py,*) product
* $run(ursa.in.py,/) quotient
* $run(ursa.in.py,%) remainder
* $run(ursa.in.py,+) addition of numbers, or concatenation of strings, byte strings or lists
* $run(ursa.in.py,-) subtraction
* $run(ursa.in.py,==) equals (value equality for atomic values, reference equality for containers, structs and enums, unless they [define their own equality](#equality))
* $run(ursa.in.py,!=) not equals: always the opposite of $run(ursa.in.py,==)
* $run(ursa.in.py,<) less than
* $run(ursa.in.py,<=) less than or equal
* $run(ursa.in.py,>) greater than
* $run(ursa.in.py,>=) greater than or equal
* $run(ursa.in.py,is) variant test (see [Enums](#enums))
* $run(ursa.in.py,&) bitwise and
* $run(ursa.in.py,^) bitwise exclusive-or
* $run(ursa.in.py,|) bitwise or
* $run(ursa.in.py,<<) left shift
* $run(ursa.in.py,>>) right shift
* $run(ursa.in.py,>>>) logical right shift, for [sized whole numbers](#sized-numbers) only

### Assignments

A variable or object property may be assigned to with the assignment operator $run(ursa.in.py,:=):

$run(ursabox.in.py){
var x = 1
x := x + 1 // x is now 2
}

The value of an assignment is $run(ursa.in.py,void).

### Conditionals

The $run(ursa.in.py,if)…$run(ursa.in.py,else) form is used to evaluate expressions conditionally. $run(ursa.in.py,if) is followed by the condition; if it evaluates to true, the block following the condition will be evaluated; otherwise the block following $run(ursa.in.py,else) will be:

$run(ursabox.in.py){
if true {1} else {2} // value: 1
if false {3} else {4} // value: 4
}

The value of an $run(ursa.in.py,if) without an $run(ursa.in.py,else) is $run(ursa.in.py,void), whether or not the block is evaluated.

Conditional expressions can be chained:

$run(ursabox.in.py){
if false {1} else if false {2} else {3} // value: 3
}

The short-circuit boolean operators $run(ursa.in.py,and) and $run(ursa.in.py,or) are also provided. $run(ursa.in.py,and) evaluates its right-hand operand only if its left-hand operand is true. $run(ursa.in.py,or) evaluates its right-hand operand only if its left-hand operand is false:

$run(ursabox.in.py){
true and false // value: false
false and true // value: false
false or true  // value: true
true or false  // value: true
}

The condition of an $run(ursa.in.py,if), and the operands of $run(ursa.in.py,and) and $run(ursa.in.py,or), must be of type $run(ursa.in.py,Bool).

<h4 id="used-values">Used and discarded values</h4>

When the value of an $run(ursa.in.py,if) is used, its branches must have the same type. When its value is discarded, they may have different types:

$run(ursabox.in.py){
let n = 3
let size = if n > 2 {"big"} else {"small"} // OK: both are Str
if n > 2 {size} else {n} // OK: the value is discarded
let bad = if n > 2 {"big"} else {0} // error: Str and Num
}

The same is true of the arms of a [$run(ursa.in.py,match)](#match).

A statement may not silently discard a value: it is an error if its type is not $run(ursa.in.py,Void). To discard a value on purpose, use $run(ursa.in.py,let _ =), which can be used any number of times in a block:

$run(ursabox.in.py){
let l = [1\, 2\, 3]
l.push(4) // OK: the value is void
let _ = l.pop() // OK: the value is discarded on purpose
l.pop() // error: discards a value of type Option<Num>
l
}

The exception is that an $run(ursa.in.py,if) or [$run(ursa.in.py,match)](#match) used as a statement may have any value. In relaxed mode, any statement may.

The following values are discarded:

* the value of an expression in a sequence, other than the last
* the value of the body of a [loop](#loops) or a [generator](#generators)
* the value of the block of an $run(ursa.in.py,if) without an $run(ursa.in.py,else), even if the value of the $run(ursa.in.py,if) itself is used
* the values of the branches of an $run(ursa.in.py,if), or the arms of a $run(ursa.in.py,match), whose own value is discarded

Other values are used. In particular, these are:

* the value of the last expression of a function body, even if the function's return type is $run(ursa.in.py,Void)
* the value that initializes a constant or variable
* the value of an argument of a function
* the value of the last expression at the top level of a program, because the REPL prints it

<h3 id="loops">Loops</h3>

A general loop is written with the $run(ursa.in.py,loop) operator followed by a block:

$run(ursabox.in.py){
loop {} // loop forever
}

To exit a loop, use a $run(ursa.in.py,break) expression. The value of a loop, if it terminates, is the value supplied to $run(ursa.in.py,break), if any; otherwise $run(ursa.in.py,void).

$run(ursabox.in.py){
loop { break 4 } // value: 4
}

The $run(ursa.in.py,continue) expression jumps back to the top of a loop.

There is a special form of loop for use with an iterator, $run(ursa.in.py,for), which runs its body for each value that the iterator gives:

$run(ursabox.in.py){
for i in range(5) { print (i) }
}

See [Iterators](#iterators).

### Functions

Functions are first-class in Ursa. A function is written using the $run(ursa.in.py,fn) keyword, followed by its formal parameters in parentheses, followed by its body as a block. The function parameters are constant (as if declared with $run(ursa.in.py,let)). The value of a function is the value of the last expression evaluated before it returns, or the value given with $run(ursa.in.py,return), if any, or $run(ursa.in.py,void). Functions are called by adding parentheses containing zero or more arguments to a function value:

$run(ursabox.in.py){
let f = fn(x) { x + 1 }
f(1) // value: 2
}

<h3 id="iterators">Iterators</h3>

An iterator gives a sequence of values, one at a time. It is a $run(ursa.in.py,Step<Void\, R>), where $run(ursa.in.py,R) is the type of the values. $run(ursa.in.py,Step) is a built-in [enum](#enums) with two variants:

* $run(ursa.in.py,Done) means that there are no more values.
* $run(ursa.in.py,Yielded {value; next}) gives the next value, and a function $run(ursa.in.py,next), which gives the step after it.

Iterators are immutable: calling the same $run(ursa.in.py,next) again gives the same values again. [Strings](#string), [byte strings](#bytes), [lists](#list) and [maps](#map) provide an $run(ursa.in.py,iter) method that iterates over their elements. Iterators are usually written as [generators](#generators), and used with [$run(ursa.in.py,for)](#loops), but they can also be used directly:

$run(ursabox.in.py){
var step = [1\, 2\, 3].iter()
var total = 0
loop {
    match step {
        Done => { break }
        Yielded { value; next } => {
            total := total + value
            step := next()
        }
    }
}
total // value: 6
}

<h4 id="generators">Generators</h4>

A generator is a function that gives a sequence of values. It is written like a function, but with the keyword $run(ursa.in.py,gen) instead of $run(ursa.in.py,fn), and it gives each value with $run(ursa.in.py,yield), which may only be used in generators. Calling a generator runs it until its first $run(ursa.in.py,yield), and gives $run(ursa.in.py,Yielded {value; next}), or until it ends, by reaching the end of its body or by $run(ursa.in.py,return), and gives $run(ursa.in.py,Done). Calling $run(ursa.in.py,next) runs it from the $run(ursa.in.py,yield) to the next one. Like other iterators, generators are immutable, so a step can be resumed more than once: each time, the generator carries on from the same point, with its variables as they were.

Here is a generator that takes a list as input, and gives its values, doubled:

$run(ursabox.in.py){
let doubled = gen(l: List<Num>): Num {
    for n in l.iter() { yield n * 2 }
}
for n in doubled([1\, 2\, 3]) { print(n) }
}

The type annotation of a generator is the type of the values it yields. A generator that yields values of type $run(ursa.in.py,R) gives a $run(ursa.in.py,Step<Void\, R>), and its type is written $run(ursa.in.py,gen(…): R).

A generator can also be sent values. The argument of $run(ursa.in.py,next) becomes the value of the $run(ursa.in.py,yield) expression that the generator resumes from. A generator that is sent values of type $run(ursa.in.py,T) and yields values of type $run(ursa.in.py,R) gives a $run(ursa.in.py,Step<T\, R>), and is annotated with that type. (When $run(ursa.in.py,T) is $run(ursa.in.py,Void), the argument of $run(ursa.in.py,next) may be left out.) The type of $run(ursa.in.py,next) is $run(ursa.in.py,Gen<T\, R>), which is a built-in [alias](#type-aliases) of $run(ursa.in.py,fn(x: T): Step<T\, R>). Here is a generator that keeps a running total of the numbers it is sent:

$run(ursabox.in.py){
let totalizer = gen(): Step<Num\, Num> {
    var i = 0
    loop {
        i := i + (yield i)
    }
}
let send = fn(s: Step<Num\, Num>\, x: Num): Step<Num\, Num> {
    match s {
        Done => s
        Yielded { value; next } => {
            print(value)
            next(x)
        }
    }
}
send(send(send(totalizer()\, 3)\, 2)\, 0) // prints: 0\, 3\, 5
}

A function made in a generator may not use the generator’s variables (those declared with $run(ursa.in.py,var)), because resuming the generator copies them.

<h4 id="continuations">Continuations</h4>

A continuation is the rest of a computation: what remains to be done with the value of an expression. $run(ursa.in.py,reset) and $run(ursa.in.py,shift) let a program get a continuation as a function, which it can call later, more than once, or not at all. This can be used to make things that would otherwise have to be built in to the language, such as exceptions, coroutines and backtracking search. ($run(ursa.in.py,reset) and $run(ursa.in.py,shift) are known as “delimited control operators”.)

$run(ursa.in.py,reset(f)) calls the function $run(ursa.in.py,f) with a new _prompt_, and returns its result. The prompt marks where the continuation ends. Its type is $run(ursa.in.py,Prompt<T>), where $run(ursa.in.py,T) is the type of the result.

If $run(ursa.in.py,p) is a prompt, $run(ursa.in.py,p.shift(g)) abandons the computation as far as the $run(ursa.in.py,reset) that made $run(ursa.in.py,p), and calls $run(ursa.in.py,g) with the continuation. The result of $run(ursa.in.py,g) becomes the result of the $run(ursa.in.py,reset). Calling the continuation with a value carries on from the $run(ursa.in.py,shift), which has that value, and gives the result of the $run(ursa.in.py,reset). For example:

$run(ursabox.in.py){
reset(fn(p) { 1 + p.shift(fn(k) { k(10) * k(20) }) }) // (1 + 10) * (1 + 20) = 231
}

$run(ursa.in.py,shift) may be used in any function that is given the prompt. The function’s type does not say that it uses $run(ursa.in.py,shift), other than by its having the prompt. Here is a function that leaves a computation early, by not using its continuation:

$run(ursabox.in.py){
let divide = fn(p: Prompt<Result<Num\, Str>>\, a: Num\, b: Num): Num {
    if b == 0 {
        p.shift(fn(k) { Result.Err { error = "division by zero" } })
    } else {
        a / b
    }
}
reset(fn(p) { Result.Ok { value = divide(p\, 1\, 0) + 1 } }) // gives the Err
}

With $run(ursa.in.py,Step), a function can give values to a $run(ursa.in.py,for) loop from inside other functions, which a [generator](#generators) cannot do:

$run(ursabox.in.py){
let count = fn(p: Prompt<Step<Void\, Num>>\, n: Num) {
    if n > 0 {
        count(p\, n - 1)
        p.shift(fn(next) { Step.Yielded { value = n; next = next } })
    }
}
for i in reset(fn(p) { count(p\, 3); Step.Done }) { print(i) } // prints: 1\, 2\, 3
}

Each time that a continuation is called, the functions in it carry on with their variables as they were at the $run(ursa.in.py,shift), even if an earlier call changed them. This is not possible for a variable (declared with $run(ursa.in.py,var)) that is also used by a function made inside the function it belongs to. Calling a continuation with such a variable more than once is an error. Values such as lists are not copied: changes to them are seen by later calls.

It is an error to use a prompt once its $run(ursa.in.py,reset) has finished. However, calling a continuation makes its prompt usable again while the continuation runs. It is also an error if, between the $run(ursa.in.py,reset) and the $run(ursa.in.py,shift), there is a $run(ursa.in.py,launch), a call from JavaScript, a function given to $run(ursa.in.py,sortedBy), or an $run(ursa.in.py,equals) method called by an operator or a built-in method.


<h3 id="structs">Structs and traits</h3>

_This area of Ursa is under development and will change in some details._

#### Structs

A struct is declared with $run(ursa.in.py,struct), followed by its name and its members in braces. Each member has a type annotation, a default value, or both; members declared with $run(ursa.in.py,var) may be assigned to, while other members are constant:

$run(ursabox.in.py){
struct Point {
    x: Num
    y: Num = 0
    var label: Str = ""
}
}

A struct literal gives the struct's name and values for its members. Members with a default value may be omitted; the default is evaluated each time a literal omits the member. Members are accessed with a dot:

$run(ursabox.in.py){
let p = Point {x = 3}
p.label := "p"
p.x + p.y // value: 3
}

Structs are nominally typed: two structs with the same members are different types. A struct's type is known in the whole of the block that declares it, so structs may refer to one another, or to themselves, but its literals may only be written after its declaration:

$run(ursabox.in.py){
struct Node {
    value: Num
    next: Option<Node> = None
}
}

#### Methods

Methods are added to a struct with an $run(ursa.in.py,impl) block. The first parameter of a method is $run(ursa.in.py,self), the struct value on which the method is called. Within an $run(ursa.in.py,impl), the type $run(ursa.in.py,Self) is the struct's type:

$run(ursabox.in.py){
impl Point {
    norm2: fn(self) { self.x * self.x + self.y * self.y }
    plus: fn(self\, other: Self): Self { Point {x = self.x + other.x; y = self.y + other.y} }
}
Point {x = 3; y = 4}.norm2() // value: 25
}

A struct may have several $run(ursa.in.py,impl) blocks, but each method name may only be defined once.

A method may have type parameters of its own:

$run(ursabox.in.py){
struct Pair { a: Num; b: Num }
impl Pair {
    map: fn<U>(self\, f: fn(n: Num): U): List<U> { [f(self.a)\, f(self.b)] }
}
Pair {a = 1; b = 2}.map(fn(n) { n.toString() }) // value: ["1"\, "2"]
}

#### Associated functions

A function in an $run(ursa.in.py,impl) whose first parameter is not $run(ursa.in.py,self) is called on the struct, rather than on one of its values. This is useful for making values of the struct:

$run(ursabox.in.py){
impl Point {
    diagonal: fn(n: Num): Self { Point {x = n; y = n} }
}
Point.diagonal(3).norm2() // value: 18
}

If there is also a variable with the same name as the struct, $run(ursa.in.py,Point.diagonal) means the struct's function, if it has one of that name. An associated function may not have the same name as a variant of its enum.

The type arguments of a generic struct or enum may be given before the dot, which is useful when nothing else says what they are:

$run(ursabox.in.py){
struct Stack<T> { items: List<T> }
impl<T> Stack<T> {
    new: fn(): Self { Stack {items = []} }
}
let s = Stack<Num>.new()
let missing = Option<Str>.None
}

Associated functions may also be declared in [traits](#trait-functions).

Struct and trait declarations and $run(ursa.in.py,impl)s run where they appear in their block, like declarations made with $run(ursa.in.py,let). So struct defaults and method bodies can use constants and variables declared earlier, but not later; and, like a constant, an $run(ursa.in.py,impl) is in scope from where it appears to the end of its block, so a struct's methods can only be used there: not before the $run(ursa.in.py,impl), even inside a function defined earlier, nor outside the block. An $run(ursa.in.py,impl) must be in the same block as its struct. A value of a struct may be passed or returned out of the block that declares the struct, but there only its members can be used, and it can be compared with $run(ursa.in.py,==) and $run(ursa.in.py,!=).

$run(ursabox.in.py){
let scale = 2
struct C { n: Num }
let f = fn(c: C) { c.scaled() } // error: the impl of C comes later
impl C {
    scaled: fn(self) { self.n * scale } // OK: scale is declared earlier
}
let k = C {n = 3}.scaled() // OK: the impl of C comes earlier
}

A method may be marked as public with $run(ursa.in.py,pub); this is not yet enforced.

<h4 id="traits">Traits</h4>

A trait declares methods that a struct may implement. Its methods may have default implementations, which are used unless an implementation gives its own. In a trait, $run(ursa.in.py,Self) is the type of the struct that implements it:

$run(ursabox.in.py){
trait Shape {
    area: fn(self): Num
    isBig: fn(self): Bool { self.area() > 100 }
}
struct Square { side: Num }
impl Shape for Square {
    area: fn(self) { self.side * self.side }
}
Square {side = 11}.isBig() // value: true
}

An implementation of a trait must implement every method of the trait that has no default, and no other methods. The types of its methods' parameters and results may be omitted, in which case they are those given by the trait.

A trait may have super-traits, which every struct that implements it must also implement:

$run(ursabox.in.py){
trait Named { name: fn(self): Str }
trait Greeter: Named {
    greet: fn(self): Str { "Hello from " + self.name() }
}
}

A generic function may have a type parameter that is bounded by a trait. It can then be used with values of any type that implements the trait:

$run(ursabox.in.py){
let biggest = fn<T: Shape>(a: T\, b: T): T {
    if a.area() >= b.area() { a } else { b }
}
}

<h4 id="trait-functions">Associated functions in traits</h4>

A trait may also declare functions without $run(ursa.in.py,self). They are called on a type that implements the trait or, in a generic function, on a type parameter that the trait bounds:

$run(ursabox.in.py){
trait Default { default: fn(): Self }
impl Default for Num { default: fn() { 0 } }
impl Default for Str { default: fn() { "" } }
Num.default() // value: 0

let orDefault = fn<T: Default>(o: Option<T>): T {
    match o { Some { value } => value; None => T.default() }
}
orDefault({"a": "x"}.get("b")) // value: ""
}

The type for which the type parameter stands is inferred where the generic function is used. If nothing there fixes it, it is an error.

The default implementations in a trait can call the trait's functions on $run(ursa.in.py,Self). The type parameters of an $run(ursa.in.py,impl) can be used in this way only in its functions without $run(ursa.in.py,self).

#### Traits as types

A trait may also be used as a type, whose values are those of every type that implements the trait. This allows values of different types to be used together:

$run(ursabox.in.py){
struct Rect { width: Num; height: Num }
impl Shape for Rect {
    area: fn(self) { self.width * self.height }
}
let totalArea = fn(shapes: List<Shape>): Num {
    var total = 0
    for s in shapes.iter() { total := total + s.area() }
    total
}
totalArea([Square {side = 2}\, Rect {width = 3; height = 4}]) // value: 16
}

A value may be used as a value of a trait where the trait is given as its type: as an argument or result of a function, a value yielded by a generator, or a struct member; or as an element of a list or map literal used there. Only the trait's methods can then be used on it, and $run(ursa.in.py,==). A $run(ursa.in.py,List<Square>) is not a $run(ursa.in.py,List<Shape>), because a $run(ursa.in.py,Rect) could be added to the latter.

A trait can be used as a type only if its methods, and those of its super-traits, all have $run(ursa.in.py,self), use $run(ursa.in.py,Self) only as the type of $run(ursa.in.py,self), and have no type parameters.

<h4 id="type-aliases">Type aliases</h4>

A $run(ursa.in.py,typealias) declaration gives another name to a type. It may have type parameters:

$run(ursabox.in.py){
typealias Handler = fn(req: Str\, count: Num): Bool
typealias Table<V> = Map<Str\, List<V>>
let handlers: List<Handler> = []
let index: Table<Num> = {"primes": [2\, 3\, 5]}
}

The type parameters of an alias may have bounds, which are [checked](#type-bounds) wherever the alias is used. They must include the bounds that its type needs.

An alias does not make a new type: it can be used wherever the type can, and the other way round. If an alias's type arguments are left out, they are inferred. An alias of a struct or enum may also be used in expressions:

$run(ursabox.in.py){
struct Point { x: Num; y: Num }
typealias P = Point
P {x = 1; y = 2}.y // value: 2
typealias NumOption = Option<Num>
NumOption.Some {value = 3}.unwrapOr(0) // value: 3
}

An $run(ursa.in.py,impl) must be written for the type itself, not for an alias of it, though the trait that it implements may be named by an alias. An alias can be used as a type anywhere in the block that declares it, even before its declaration. It may use other aliases, but not itself, even indirectly: a recursive type must be a [struct](#structs) or [enum](#enums).

<h4 id="equality">Equality</h4>

By default, $run(ursa.in.py,==) is true of two structs or enums only if they are the same value. A type may define its own equality by implementing the built-in trait $run(ursa.in.py,Eq), which has one method, $run(ursa.in.py,equals):

$run(ursabox.in.py){
struct Fraction { num: Num; den: Num }
impl Eq for Fraction {
    equals: fn(self\, other) { self.num * other.den == other.num * self.den }
}
Fraction {num = 1; den = 2} == Fraction {num = 2; den = 4} // value: true
Fraction {num = 1; den = 2} != Fraction {num = 1; den = 3} // value: true
}

Only values of the same type can be compared; in relaxed mode, values of different types are not equal, and $run(ursa.in.py,equals) is not called to compare them. $run(ursa.in.py,!=) is always the opposite of $run(ursa.in.py,==). The types $run(ursa.in.py,Void), $run(ursa.in.py,Bool), $run(ursa.in.py,Num), $run(ursa.in.py,Float) and $run(ursa.in.py,Str) already implement $run(ursa.in.py,Eq).

<h4 id="arithmetic">Arithmetic</h4>

The built-in trait $run(ursa.in.py,Arith) is implemented by the types that have arithmetic: all the types of [number](#numbers). As the bound of a type parameter, it allows a function to work on any of them:

$run(ursabox.in.py){
let sum = fn<T: Arith>(l: List<T>\, zero: T): T {
    var total = zero
    for x in l.iter() { total := total + x }
    total
}
sum([1\, 2\, 3]\, 0) // value: 6
sum([1i\, 2]\, 0) // value: 2 + 1i
}

A type may define its own arithmetic by implementing $run(ursa.in.py,Arith), for which it must also implement $run(ursa.in.py,Eq). The trait has the methods $run(ursa.in.py,add), $run(ursa.in.py,sub), $run(ursa.in.py,mul), $run(ursa.in.py,div) and $run(ursa.in.py,neg), which are used by the operators $run(ursa.in.py,+), $run(ursa.in.py,-), $run(ursa.in.py,*), $run(ursa.in.py,/) and unary $run(ursa.in.py,-):

$run(ursabox.in.py){
struct Mod7 { n: Num }
impl Eq for Mod7 { equals: fn(self\, other) { self.n == other.n } }
impl Arith for Mod7 {
    neg: fn(self) { Mod7 {n = (7 - self.n) % 7} }
    add: fn(self\, right) { Mod7 {n = (self.n + right.n) % 7} }
    sub: fn(self\, right) { self + -right }
    mul: fn(self\, right) { Mod7 {n = self.n * right.n % 7} }
    div: fn(self\, right) { Mod7 {n = self.n * right.n ** 5 % 7} }
}
(Mod7 {n = 3} / Mod7 {n = 5}).n // value: 2
}

#### Implementing traits for built-in types

A trait may be implemented for a built-in type, but only at the top level of a program:

$run(ursabox.in.py){
trait Show { show: fn(self): Str }
impl Show for Num { show: fn(self) { "number " + self.toString() } }
impl Show for Str { show: fn(self) { "string " + self } }
3.show() // value: "number 3"
}

This can be done for $run(ursa.in.py,Void), $run(ursa.in.py,Bool), $run(ursa.in.py,Num), $run(ursa.in.py,Float), the sized numbers, $run(ursa.in.py,Str), $run(ursa.in.py,Bytes), $run(ursa.in.py,List), $run(ursa.in.py,Map), $run(ursa.in.py,Dir), $run(ursa.in.py,DirValue), $run(ursa.in.py,Option), $run(ursa.in.py,Result) and $run(ursa.in.py,Step). The trait's methods may not have the names of methods that the type already has.

#### Generic structs and traits

Structs and traits may have type parameters. The type arguments of a struct literal are inferred, but may be given explicitly. An $run(ursa.in.py,impl) for a generic struct must be for all its instances:

$run(ursabox.in.py){
struct Box<T> { v: T }
impl<T> Box<T> {
    value: fn(self): T { self.v }
}
Box {v = "hello"}.value().len() // value: 5
Box<Num> {v = 1}.value() // value: 1
}

A generic trait may be implemented for particular type arguments, or for those of a generic struct:

$run(ursabox.in.py){
trait Container<T> {
    get: fn(self\, i: Num): T
    first: fn(self): T { self.get(0) }
}
struct Bag { items: List<Num> }
impl Container<Num> for Bag {
    get: fn(self\, i) { self.items.get(i) }
}
impl<T> Container<T> for Box<T> {
    get: fn(self\, i) { self.v }
}
}

The type parameters of an $run(ursa.in.py,impl) may have bounds, in which case it is only for those instances of the struct whose type arguments satisfy them:

$run(ursabox.in.py){
impl<T: Show> Show for Box<T> { show: fn(self) { "box of " + self.v.show() } }
Box {v = Box {v = 1}}.show() // value: "box of box of number 1"
Box {v = true}.show() // error: Bool does not implement Show
}

A struct may have only one $run(ursa.in.py,impl) of each trait. Struct inheritance is not supported.

<h4 id="type-bounds">Bounds of type arguments</h4>

The type parameters of a struct, enum or trait may have bounds too. They are checked wherever the type is given type arguments, so a type parameter used as one must have the bounds that the type needs. The $run(ursa.in.py,impl) that a type argument needs may come later in the block, so the members of a struct can have types that need its own $run(ursa.in.py,impl)s:

$run(ursabox.in.py){
struct Label<T: Show> { value: T }
let f = fn(l: Label<Bool>): Num { 1 } // error: Bool does not implement Show
let g = fn<T>(l: Label<T>): Num { 1 } // error: T does not implement Show
let h = fn<T: Show>(l: Label<T>): Str { l.value.show() } // OK
struct Tree { branches: List<Label<Tree>> }
impl Show for Tree { show: fn(self) { "tree" } } // OK: Label<Tree> needs this
}

<h4 id="enums">Enums</h4>

An enum is a type whose values are each one of its variants. It is declared with $run(ursa.in.py,enum), followed by its name and its variants in braces. A variant may have members, declared like the members of a struct (but never $run(ursa.in.py,var): enum values are constant), or none:

$run(ursabox.in.py){
enum Shape {
    Circle { radius: Num }
    Rect { width: Num; height: Num = 1 }
    Empty
}
}

A variant is written with its enum's name, and, if it has members, a literal giving their values, as for a struct. Members with a default value may be omitted:

$run(ursabox.in.py){
let c = Shape.Circle {radius = 2}
let r = Shape.Rect {width = 3}
let e = Shape.Empty
}

Where the enum is already known, from the type of a parameter, a function's return type, or the value being matched, the enum's name may be left out:

$run(ursabox.in.py){
let unit = fn(): Shape { Rect {width = 1} }
}

Like structs, enums are nominally typed, are scoped like $run(ursa.in.py,let), and may be generic and have $run(ursa.in.py,impl)s and implement traits. Their members can be used by $run(ursa.in.py,match), or after an $run(ursa.in.py,is) test. The built-in generic enums $run(ursa.in.py,Option<T>) (variants $run(ursa.in.py,Some {value: T}) and $run(ursa.in.py,None)) and $run(ursa.in.py,Result<T\, E>) (variants $run(ursa.in.py,Ok {value: T}) and $run(ursa.in.py,Err {error: E})) are described in the [standard library](</stdlib/index.html>).

<h4 id="match">Match</h4>

A $run(ursa.in.py,match) expression chooses among its arms by the variant of a value. Each arm is a pattern, $run(ursa.in.py,=>), and an expression. A pattern names a variant, and may bind some of its members: $run(ursa.in.py,radius) binds the member $run(ursa.in.py,radius), and $run(ursa.in.py,w = width) binds the member $run(ursa.in.py,width) to $run(ursa.in.py,w). The pattern $run(ursa.in.py,else) matches any value. Arms are separated by newlines or semicolons, and are tried in order:

$run(ursabox.in.py){
let area = fn(s: Shape): Num {
    match s {
        Circle { radius } => 3.14159 * radius * radius
        Rect { w = width; height } => w * height
        Empty => 0
    }
}
area(Shape.Rect {width = 3; height = 2}) // value: 6
}

The arms of a $run(ursa.in.py,match) must cover every variant, or end with $run(ursa.in.py,else); in relaxed mode, a value that matches no arm is a run-time error. An arm that can never match, because its variant is matched by an earlier arm, or it comes after $run(ursa.in.py,else), is an error, as is an $run(ursa.in.py,else) arm when every variant is already matched. As with $run(ursa.in.py,if), when the value of a $run(ursa.in.py,match) is [used](#used-values), all its arms must have the same type.

When the value matched is a variable that is not $run(ursa.in.py,var), or a member of one that is not $run(ursa.in.py,var), each arm may also read the members of its variant from the variable (see below):

$run(ursabox.in.py){
let radius = fn(s: Shape): Num {
    match s {
        Circle => s.radius
        else => 0
    }
}
}

<h4 id="is">Variant tests</h4>

The expression $run(ursa.in.py,x is Variant) is true when the value of $run(ursa.in.py,x) is that variant. As in a $run(ursa.in.py,match), the variant may be named with or without its enum. $run(ursa.in.py,is) binds more tightly than $run(ursa.in.py,not), $run(ursa.in.py,and) and $run(ursa.in.py,or), so $run(ursa.in.py,not x is None) means $run(ursa.in.py,not (x is None)).

When $run(ursa.in.py,x) is a variable that is not $run(ursa.in.py,var), or a member of one that is not $run(ursa.in.py,var), a test narrows it: in the block of an $run(ursa.in.py,if) whose condition is the test, and after $run(ursa.in.py,and), the members of the variant can be read from $run(ursa.in.py,x):

$run(ursabox.in.py){
let area = fn(s: Shape): Num {
    if s is Circle {
        3.14159 * s.radius * s.radius
    } else if s is Rect and s.height > 0 {
        s.width * s.height
    } else {
        0
    }
}
area(Shape.Rect {width = 3; height = 2}) // value: 6
}

Where a test has failed, and only one variant is left, $run(ursa.in.py,x) is narrowed to that variant. This applies in the $run(ursa.in.py,else) of an $run(ursa.in.py,if), after $run(ursa.in.py,or), and, when a block that ends with $run(ursa.in.py,return), $run(ursa.in.py,break) or $run(ursa.in.py,continue) follows the test, in the rest of the block that contains the $run(ursa.in.py,if):

$run(ursabox.in.py){
struct Node { value: Num; next: Option<Node> = None }
let sum = fn(n: Option<Node>): Num {
    if n is None { return 0 }
    n.value.value + sum(n.value.next)
}
}

A narrowed variable keeps its enum type. To bind members to new names, use $run(ursa.in.py,match).

### Asynchronous execution

_This area of Ursa is under development and will change in some details._

It is possible to make an expression run asynchronously by prefixing it with `launch`. This gives an “operation”.

$run(ursabox.in.py){
let p = launch f()
g() // g may be called before f returns
}

Operations can be “awaited”:

$run(ursabox.in.py){
let x = await p // x now has the value computed by f()
}

When the main program stops running, any currently-running operations are also stopped.

### $run(ursa.in.py,use)

The $run(ursa.in.py,use) expression imports definitions from outside the current module. The expression $run(ursa.in.py,use x.y.z) is equivalent to $run(ursa.in.py,let z = x.use("y.z")).