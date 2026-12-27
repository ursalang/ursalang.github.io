# JavaScript bindings

Ursa can use the facilities of the underlying JavaScript system. There is a general-purpose mechanism for binding globals and importing libraries.

## $run(ursa.in.py,use js)

$run(ursa.in.py,use js) offers a generic interface to JavaScript globals. $run(ursa.in.py,use js.foo) binds JavaScript global `foo` to the identifier $run(ursa.in.py,foo).

## $run(ursa.in.py,use jslib)

$run(ursa.in.py,use jslib) offers a generic interface to JavaScript libraries. $run(ursa.in.py,use jslib.foo) imports the library `foo` and binds it to the identifier $run(ursa.in.py,foo).

## Byte arrays

A JavaScript `Uint8Array` (including a Node `Buffer`) becomes a copy of it as $run(ursa.in.py,Bytes), and $run(ursa.in.py,Bytes) become a `Uint8Array`.

## Missing values

Ursa has no equivalent of JavaScript’s `null`. JavaScript’s `undefined` is Ursa’s $run(ursa.in.py,void). Two functions convert between JavaScript values that may be missing and Ursa’s $run(ursa.in.py,Option):

* $run(ursa.in.py,fromNullable(x)) gives $run(ursa.in.py,None) if $run(ursa.in.py,x) is JavaScript’s `null` or `undefined`, and otherwise $run(ursa.in.py,Some {value = x}).
* $run(ursa.in.py,toNullable(o)) gives the value of an $run(ursa.in.py,Option), or JavaScript’s `null` if it is $run(ursa.in.py,None).
