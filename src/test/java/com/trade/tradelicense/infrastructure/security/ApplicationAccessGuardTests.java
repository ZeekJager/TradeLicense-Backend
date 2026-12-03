package com.trade.tradelicense.infrastructure.security;

import com.trade.tradelicense.application.common.TradeLicenseApplicationRepositoryPort;
import com.trade.tradelicense.domain.aggregates.TradeLicenseApplication;
import com.trade.tradelicense.domain.enums.UserRole;
import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.RETURNS_DEEP_STUBS;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class ApplicationAccessGuardTests {

    private final UUID ownerId = UUID.randomUUID();
    private final TradeLicenseApplicationRepositoryPort repository = mock(TradeLicenseApplicationRepositoryPort.class);
    private final ApplicationAccessGuard guard = new ApplicationAccessGuard(repository);
    private final TradeLicenseApplication application = mock(TradeLicenseApplication.class, RETURNS_DEEP_STUBS);

    ApplicationAccessGuardTests() {
        when(application.applicant().getUserId().value()).thenReturn(ownerId);
        when(repository.findById(any())).thenReturn(Optional.of(application));
    }

    private AuthenticatedUser user(UUID id, UserRole role) {
        return new AuthenticatedUser(id, "Test User", "test@example.com", role);
    }

    @Test
    void customerCanReadOwnApplication() {
        assertThat(guard.canRead(application, user(ownerId, UserRole.CUSTOMER))).isTrue();
    }

    @Test
    void customerCannotReadSomeoneElsesApplication() {
        AuthenticatedUser stranger = user(UUID.randomUUID(), UserRole.CUSTOMER);

        assertThat(guard.canRead(application, stranger)).isFalse();
        assertThatThrownBy(() -> guard.requireReadAccess(UUID.randomUUID(), stranger))
                .isInstanceOf(ResponseStatusException.class)
                .hasMessageContaining("not found");
    }

    @Test
    void staffCanReadAnyApplication() {
        for (UserRole role : new UserRole[]{UserRole.REVIEWER, UserRole.APPROVER, UserRole.ADMIN}) {
            assertThat(guard.canRead(application, user(UUID.randomUUID(), role))).as(role.name()).isTrue();
        }
    }

    @Test
    void anonymousCannotRead() {
        assertThat(guard.canRead(application, null)).isFalse();
    }
}
