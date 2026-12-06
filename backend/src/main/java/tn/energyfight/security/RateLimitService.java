package tn.energyfight.security;

import org.springframework.stereotype.Service;
import tn.energyfight.common.TooManyRequestsException;

import java.time.Duration;
import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class RateLimitService {

    private final Map<String, Deque<Instant>> buckets = new ConcurrentHashMap<>();

    public void checkLimit(String key, int maxRequests, Duration window, String errorMessage) {
        Instant now = Instant.now();
        Instant cutoff = now.minus(window);
        Deque<Instant> timestamps = buckets.computeIfAbsent(key, k -> new ArrayDeque<>());

        synchronized (timestamps) {
            while (!timestamps.isEmpty() && timestamps.peekFirst().isBefore(cutoff)) {
                timestamps.pollFirst();
            }
            if (timestamps.size() >= maxRequests) {
                throw new TooManyRequestsException(errorMessage);
            }
            timestamps.addLast(now);
        }
    }

    public void reset(String key) {
        buckets.remove(key);
    }

    public void clearAll() {
        buckets.clear();
    }
}
