import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { sanitizeArticle } from "../src/lib/reader-sanitize.js";

describe("sanitizeArticle", () => {
  it("removes script tags and on* attributes", () => {
    const out = sanitizeArticle('<p onclick="alert(1)" style="color:red">Hello</p><script>alert("x")</script>');
    assert.equal(out, "<p>Hello</p>");
  });

  it("drops javascript: and data: URLs", () => {
    assert.equal(sanitizeArticle('<a href="javascript:alert(1)">x</a>'), "<a>x</a>");
    assert.equal(sanitizeArticle('<a href="java&#115;cript:alert(1)">x</a>'), "<a>x</a>");
    assert.equal(sanitizeArticle('<img src="data:image/png;base64,AAAA" alt="pic">'), '<img alt="pic">');
    assert.equal(sanitizeArticle('<img src="javascript:alert(1)" alt="pic">'), '<img alt="pic">');
  });

  it("keeps nested allowed tags and drops the rest while keeping their text", () => {
    const out = sanitizeArticle('<div><section><p>Hi <strong>there <em>you</em></strong><span>!</span></p></section></div>');
    assert.equal(out, "<p>Hi <strong>there <em>you</em></strong>!</p>");
  });

  it("escapes text", () => {
    assert.equal(sanitizeArticle("<p>a < b & c > d</p>"), "<p>a &lt; b &amp; c &gt; d</p>");
    assert.equal(sanitizeArticle('<p title="x">&lt;safe&gt; &amp; "quoted"</p>'), '<p>&lt;safe&gt; &amp; "quoted"</p>');
  });

  it("drops script, style, iframe, object, embed, form, svg and math entirely", () => {
    const input = '<p>keep</p><script>bad()</script><style>p{}</style><iframe><p>no</p></iframe>'
      + '<object><p>no</p></object><embed src="x"><form><p>no</p></form>'
      + '<svg><text>no</text></svg><math><mi>no</mi></math><p>also</p>';
    assert.equal(sanitizeArticle(input), "<p>keep</p><p>also</p>");
  });

  it("resolves relative URLs against the base and keeps only http(s)", () => {
    const out = sanitizeArticle('<a href="/story">read</a><img src="pics/a.jpg" alt="A">', "https://example.com/news/page");
    assert.equal(out, '<a href="https://example.com/story" rel="noopener noreferrer" target="_blank">read</a><img src="https://example.com/news/pics/a.jpg" alt="A">');
    assert.equal(sanitizeArticle('<a href="ftp://x/y">x</a>', "https://example.com/"), "<a>x</a>");
    assert.equal(sanitizeArticle('<a href="//other.test/a">x</a>', "https://example.com/"), '<a href="https://other.test/a" rel="noopener noreferrer" target="_blank">x</a>');
  });

  it("keeps the rest of the allowed set and its listed attributes", () => {
    const out = sanitizeArticle('<blockquote cite="x"><h2>H</h2><h3>H3</h3><h4>H4</h4><ul><li>a</li></ul><ol><li>b</li></ol><figure><figcaption>cap</figcaption></figure><pre><code>x = 1</code></pre><p>a<br>b</p></blockquote>');
    assert.equal(out, "<blockquote><h2>H</h2><h3>H3</h3><h4>H4</h4><ul><li>a</li></ul><ol><li>b</li></ol><figure><figcaption>cap</figcaption></figure><pre><code>x = 1</code></pre><p>a<br>b</p></blockquote>");
  });

  it("drops comments and declarations", () => {
    assert.equal(sanitizeArticle("<!doctype html><!-- secret --><p>ok</p>"), "<p>ok</p>");
  });
});
