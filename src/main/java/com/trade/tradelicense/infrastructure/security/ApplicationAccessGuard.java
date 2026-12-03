package com.trade.tradelicense.infrastructure.security;

import com.trade.tradelicense.application.common.TradeLicenseApplicationRepositoryPort;
import com.trade.tradelicense.domain.aggregates.TradeLicenseApplication;
import com.trade.tradelicense.domain.enums.UserRole;
import com.trade.tradelicense.domain.valueobjects.ApplicationId;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;

import java.util.EnumSet;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;

/**
 * Read access to applications: staff roles see every application, customers and licensees
 * only the ones they applied for. Someone else's application is reported as not found so its
 * existence is not revealed.
 */
@Component
public class ApplicationAccessGuard {
    private static final Set<UserRole> STAFF = EnumSet.of(UserRole.REVIEWER, UserRole.APPROVER, UserRole.ADMIN);

    private final TradeLicenseApplicationRepositoryPort repository;

    public ApplicationAccessGuard(TradeLicenseApplicationRepositoryPort repository) {
        this.repository = Objects.requireNonNull(repository, "Trade license application repository is required");
    }

    public boolean canRead(TradeLicenseApplication application, AuthenticatedUser user) {
        if (user == null) {
            return false;
        }
        if (STAFF.contains(user.role())) {
            return true;
        }
        return application.applicant().getUserId().value().equals(user.id());
    }

    public void requireReadAccess(UUID applicationId, AuthenticatedUser user) {
        TradeLicenseApplication application = repository.findById(new ApplicationId(applicationId))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
        if (!canRead(application, user)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found");
        }
    }
}
