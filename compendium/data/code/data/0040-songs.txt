/* The songs: how they're written */
/* The songs are in the files after this one, one file per group.
   Every song here is old enough to be in the public domain.
   A line is bars divided by |. A chord goes in [brackets] at the start of its bar and lasts until the next one;
   [F@3] changes on the bar's third beat; [-] is silence, for the words sung before the first strum.
   A line starting with # is a heading. In a song marked free, the lines are words and chords with no bars, because
   the timing hasn't been checked, so there's no beat to play along with.
   Never change a published id: progress is saved under it. */
const SONG_GROUPS = ['Folk and campfire', 'Hymns', 'Christmas carols', 'Hawaiian'];
/** @type {Song[]} */
const SONGS = [];
