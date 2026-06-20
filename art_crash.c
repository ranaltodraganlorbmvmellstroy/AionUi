#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main() {
    // Allocate a block of memory.
    // We need 5 rows of 16 bytes each so the art looks good in a standard hex dump.
    size_t size = 16 * 5;
    char *art_buffer = (char *)malloc(size);

    if (art_buffer == NULL) {
        printf("Memory allocation failed\n");
        return 1;
    }

    // 1. Fill the buffer with spaces (0x20) as the "background"
    memset(art_buffer, 0x20, size);

    // 2. Draw the letter 'H' using 'X' (0x58).
    // The standard hex dump shows 16 bytes per line.

    // Row 1: X   X (indices 0 and 4)
    art_buffer[0] = 0x58; art_buffer[4] = 0x58;

    // Row 2: X   X (indices 16 and 20)
    art_buffer[16] = 0x58; art_buffer[20] = 0x58;

    // Row 3: XXXXX (indices 32 through 36)
    art_buffer[32] = 0x58; art_buffer[33] = 0x58; art_buffer[34] = 0x58;
    art_buffer[35] = 0x58; art_buffer[36] = 0x58;

    // Row 4: X   X (indices 48 and 52)
    art_buffer[48] = 0x58; art_buffer[52] = 0x58;

    // Row 5: X   X (indices 64 and 68)
    art_buffer[64] = 0x58; art_buffer[68] = 0x58;

    printf("Art loaded into memory at: %p\n", (void*)art_buffer);
    printf("Initiating Segmentation Fault...\n");

    // 3. Intentionally trigger a Segmentation Fault (null pointer dereference)
    int *crash_ptr = NULL;
    *crash_ptr = 42;

    // This code will never run, creating a memory leak
    free(art_buffer);
    return 0;
}
