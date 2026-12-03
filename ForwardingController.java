package com.bloodnet.bloodnet.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class ForwardingController {

    // Forward all non-API, non-static traffic to React's index.html (SPA support)
    @RequestMapping(value = "/**/{path:[^\\.]*}")
    public String forwardRoute(HttpServletRequest request) {
        String path = request.getRequestURI();
        // Don't forward API or static asset requests
        if (path.startsWith("/api/") || path.contains(".")) {
            return null;
        }
        return "forward:/index.html";
    }
}
