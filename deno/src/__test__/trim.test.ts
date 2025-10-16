import { describe, it } from "https://deno.land/std@0.204.0/testing/bdd.ts";
import { assertEquals } from "https://deno.land/std@0.204.0/assert/assert_equals.ts";

describe('trim', () => {
    it('returns a trimed string', () => {
        // Given
        const trim = (str: string): string => {
            let start = 0;
            let end = str.length - 1;
            while(str[start] === " ") {
                start++;
            }
            while(str[end] === " ") {
                end--;
            }
            return str.substring(start, end + 1);
        };

        assertEquals(trim("abc"), "abc");
        assertEquals(trim("   abc"), "abc");
        assertEquals(trim("abc  "), "abc");
        assertEquals(trim("  abc  "), "abc");
        assertEquals(trim("  je suis d'accord     "), "je suis d'accord");
    })
})
