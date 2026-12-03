/* Cryptographically secure password generation with unbiased random index selection. */
(function (global) {
    'use strict';

    function randomIndex(max) {
        if (!global.crypto || !global.crypto.getRandomValues) {
            throw new Error('Secure password generation is unavailable. Use a modern browser over HTTPS.');
        }
        var range = 0x100000000;
        var limit = Math.floor(range / max) * max;
        var values = new Uint32Array(1);
        do { global.crypto.getRandomValues(values); } while (values[0] >= limit);
        return values[0] % max;
    }

    function generate(length) {
        var groups = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz', '0123456789', '!@#$%^&*()-_=+[]{}'];
        var all = groups.join('');
        var result = groups.map(function (group) { return group.charAt(randomIndex(group.length)); });
        while (result.length < length) result.push(all.charAt(randomIndex(all.length)));
        for (var i = result.length - 1; i > 0; i--) {
            var j = randomIndex(i + 1);
            var temp = result[i]; result[i] = result[j]; result[j] = temp;
        }
        return result.join('');
    }

    global.AIFreeKitPasswords = { generate: generate };
})(window);
