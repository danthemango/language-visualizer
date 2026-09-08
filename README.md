# cuneiform
This is a cuneiform highlighting tool, I will consider using it for other languages soon.

The source texts are in the 'text' directory.

Note: a word is composed by one or more glyphs, connected by dashes, separated by spaces, same with the associated transliteration. It will throw an exception if the dashes or spaces don't match.

## starting server
You may use any server you'd like, I'm just using the python http server for testing:
```
python -m http.server
```

# TODO
- put the translation into a whole block, one sentence at a time
- allow users to specify how many sentences to show
- should we allow users to limit the number of lines in a sentence to show? (rolling transliteration?)
